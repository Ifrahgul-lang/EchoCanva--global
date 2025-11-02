"use client";
import { useState, useEffect, useRef } from "react";
import WelcomeScreen from "./components/Screens/WelcomeScreen";
import SelectionScreen from "./components/Screens/SelectionScreen";
import CreationScreen from "./components/Screens/CreationScreen";
import RevealScreen from "./components/Screens/RevealScreen";

type Screen = "welcome" | "selection" | "creation" | "reveal";
type ChatMessage = {
  id: number;
  text: string;
  type: "ai" | "user";
};

export default function EchoCanvas() {
  // State Management
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome");
  const [selectedStyle, setSelectedStyle] = useState<string>("");
  const [isLoaded, setIsLoaded] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showCreateNewModal, setShowCreateNewModal] = useState(false);
  const [updateMode, setUpdateMode] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      text: "Hello! I'm your art companion. I can describe your artwork, help you update it, or just chat about your creation. What would you like to explore?",
      type: "ai",
    },
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [artDescription, setArtDescription] = useState("");
  const [shareLink, setShareLink] = useState("");
  const [showShareModal, setShowShareModal] = useState(false);
  const [voiceCommand, setVoiceCommand] = useState("");
  const [showVoiceIndicator, setShowVoiceIndicator] = useState(false);
  const [hoveredStyle, setHoveredStyle] = useState<string | null>(null);
  const [autoSelectingStyle, setAutoSelectingStyle] = useState<string | null>(
    null
  );
  const [showGestureOverlay, setShowGestureOverlay] = useState(false);
  const [showTapGestureIndicator, setShowTapGestureIndicator] = useState(false);
  const [audioMenuActive, setAudioMenuActive] = useState(false);
  const [lastTapTime, setLastTapTime] = useState(0);
  const [tapCount, setTapCount] = useState(0);
  const [isRecordingInstruction, setIsRecordingInstruction] = useState(false);
  const [instructionRecordingTime, setInstructionRecordingTime] = useState(0);
  const [capturedInstruction, setCapturedInstruction] = useState("");
  const [instructionMethod, setInstructionMethod] = useState("text");
  const [voiceCommandActive, setVoiceCommandActive] = useState<string | null>(
    null
  );

  // Refs
  const hoverTimerRef = useRef<NodeJS.Timeout>();
  const autoSelectTimerRef = useRef<NodeJS.Timeout>();
  const recordingTimerRef = useRef<NodeJS.Timeout>();
  const tapTimerRef = useRef<NodeJS.Timeout>();
  const instructionRecordingTimerRef = useRef<NodeJS.Timeout>();
  const createNewHoverTimerRef = useRef<NodeJS.Timeout>();
  const chatInputRef = useRef<HTMLInputElement>(null);
  const textInputRef = useRef<HTMLTextAreaElement>(null);
  const createNewButtonRef = useRef<HTMLButtonElement>(null);
  const speechSynthesisRef = useRef<SpeechSynthesis | null>(null);
  const recognitionRef = useRef<any>(null);
  const instructionRecognitionRef = useRef<any>(null);

  // Initialize app
  useEffect(() => {
    const loadTimer = setTimeout(() => {
      setIsLoaded(true);
    }, 300);

    // Initialize speech synthesis
    speechSynthesisRef.current =
      typeof window !== "undefined" ? window.speechSynthesis : null;

    // Initialize voice recognition
    initializeVoiceRecognition();

    return () => {
      clearTimeout(loadTimer);
      clearAllTimers();
    };
  }, []);

  // Auto-describe artwork when reveal screen loads
  useEffect(() => {
    if (currentScreen === "reveal" && !artDescription) {
      const autoDescribeTimer = setTimeout(() => {
        autoDescribeArtwork();
      }, 1000);

      return () => clearTimeout(autoDescribeTimer);
    }
  }, [currentScreen, artDescription]);

  const clearAllTimers = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    if (autoSelectTimerRef.current) clearTimeout(autoSelectTimerRef.current);
    if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    if (instructionRecordingTimerRef.current)
      clearInterval(instructionRecordingTimerRef.current);
    if (createNewHoverTimerRef.current)
      clearTimeout(createNewHoverTimerRef.current);
    if (recognitionRef.current) recognitionRef.current.stop();
    if (instructionRecognitionRef.current)
      instructionRecognitionRef.current.stop();
  };

  // Voice Recognition
  const initializeVoiceRecognition = () => {
    if (typeof window === "undefined") return;

    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();

      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = "en-US";

      recognitionRef.current.onstart = () => {
        setShowVoiceIndicator(true);
        playAccessibilityTone(523.25, 0.3);
        if (
          currentScreen === "selection" &&
          !showUpdateModal &&
          !showCreateNewModal
        ) {
          speakText(
            "Voice commands activated. Say 'default style' or 'accessible style' to choose."
          );
        }
      };

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = "";
        let finalTranscript = "";

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        setVoiceCommand(interimTranscript || finalTranscript);

        if (finalTranscript) {
          processVoiceCommand(finalTranscript.toLowerCase());
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.log("Speech recognition error", event.error);
        setShowVoiceIndicator(false);
        setTimeout(() => {
          if (currentScreen !== "welcome") {
            startVoiceRecognition();
          }
        }, 1000);
      };

      recognitionRef.current.onend = () => {
        setShowVoiceIndicator(false);
        setTimeout(() => {
          if (currentScreen !== "welcome") {
            startVoiceRecognition();
          }
        }, 500);
      };

      startVoiceRecognition();
    }
  };

  const startVoiceRecognition = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.start();
      } catch (error) {
        console.log("Voice recognition start error:", error);
        setTimeout(() => {
          startVoiceRecognition();
        }, 1000);
      }
    }
  };

  // Audio Functions
  const playAccessibilityTone = (
    frequency: number = 440,
    duration: number = 0.4
  ) => {
    // Audio context implementation would go here
    console.log("Playing tone:", frequency, duration);
  };

  const speakText = (text: string, rate: number = 0.9) => {
    if (!speechSynthesisRef.current) return;

    speechSynthesisRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.volume = 1;

    const voices = speechSynthesisRef.current.getVoices();
    const englishVoice = voices.find((voice) => voice.lang.startsWith("en"));
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    speechSynthesisRef.current.speak(utterance);
  };

  // Voice Command Processing - FIXED VERSION
  const processVoiceCommand = (command: string) => {
    console.log(
      "Processing voice command:",
      command,
      "on screen:",
      currentScreen
    );

    // Handle instruction recording mode - HIGHEST PRIORITY
    if (isRecordingInstruction) {
      console.log(
        "Currently recording instruction, processing command:",
        command
      );
      if (
        command.includes("stop") ||
        command.includes("finish") ||
        command.includes("done")
      ) {
        stopInstructionRecording();
        return;
      } else if (command.includes("cancel") || command.includes("back")) {
        cancelInstructionRecording();
        return;
      }
      return;
    }

    // Handle Create New Modal voice commands
    if (showCreateNewModal) {
      console.log("Create New Modal is open, processing command:", command);
      if (
        command.includes("try new") ||
        command.includes("new artwork") ||
        command.includes("first") ||
        command.includes("one") ||
        command.includes("1")
      ) {
        tryNewArtwork();
        return;
      } else if (
        command.includes("add instruction") ||
        command.includes("instruction") ||
        command.includes("second") ||
        command.includes("two") ||
        command.includes("2")
      ) {
        addNewInstruction();
        return;
      } else if (
        command.includes("start fresh") ||
        command.includes("fresh") ||
        command.includes("third") ||
        command.includes("three") ||
        command.includes("3")
      ) {
        restartFlow();
        return;
      } else if (
        command.includes("cancel") ||
        command.includes("back") ||
        command.includes("close")
      ) {
        setShowCreateNewModal(false);
        speakText("Closed create new options.");
        return;
      }
    }

    // Handle Update Modal voice commands
    if (showUpdateModal) {
      console.log("Update Modal is open, processing command:", command);
      if (
        command.includes("try again") ||
        command.includes("try") ||
        command.includes("same sound") ||
        command.includes("first") ||
        command.includes("1")
      ) {
        tryAgain();
        return;
      } else if (
        command.includes("add instruction") ||
        command.includes("instruction") ||
        command.includes("guide") ||
        command.includes("second") ||
        command.includes("2")
      ) {
        addInstruction();
        return;
      } else if (
        command.includes("cancel") ||
        command.includes("back") ||
        command.includes("close")
      ) {
        setShowUpdateModal(false);
        setUpdateMode(null);
        speakText("Closed update options.");
        return;
      }
    }

    // SCREEN-SPECIFIC COMMANDS - Only process commands relevant to current screen
    if (currentScreen === "selection") {
      if (
        command.includes("default") ||
        command.includes("normal") ||
        command.includes("standard") ||
        command.includes("first") ||
        command.includes("1")
      ) {
        handleStyleSelect("Default Style");
        return;
      } else if (
        command.includes("accessible") ||
        command.includes("high contrast") ||
        command.includes("contrast") ||
        command.includes("second") ||
        command.includes("2")
      ) {
        handleStyleSelect("Accessible Style");
        return;
      } else if (
        command.includes("help") ||
        command.includes("what can i say")
      ) {
        speakText(
          "On the selection screen, say 'default style' or 'accessible style' to choose your visual style. You can also hover over any style for 2 seconds to automatically select it."
        );
        return;
      }
    } else if (currentScreen === "creation") {
      if (
        command.includes("start recording") ||
        command.includes("start") ||
        command.includes("begin recording") ||
        command.includes("begin")
      ) {
        if (!isRecording) {
          startRecording();
        }
        return;
      } else if (
        command.includes("stop recording") ||
        command.includes("stop") ||
        command.includes("end recording") ||
        command.includes("end") ||
        command.includes("finish")
      ) {
        if (isRecording) {
          stopRecording();
        }
        return;
      } else if (
        command.includes("stop when i leave") ||
        command.includes("stop when i leave the orb") ||
        command.includes("stop when leaving") ||
        command.includes("leave to stop")
      ) {
        if (isRecording) {
          speakText(
            "Recording will stop automatically when you leave the orb area. You can also say 'stop recording' at any time."
          );
        }
        return;
      } else if (
        command.includes("back") ||
        command.includes("return") ||
        command.includes("go back")
      ) {
        goBackToSelection();
        return;
      } else if (
        command.includes("help") ||
        command.includes("what can i say")
      ) {
        speakText(
          "On the creation screen, say 'start recording' to begin, 'stop recording' to finish, or 'back' to return to style selection."
        );
        return;
      }
    } else if (currentScreen === "reveal") {
      if (
        command.includes("back") ||
        command.includes("return") ||
        command.includes("go back")
      ) {
        if (showUpdateModal) {
          setShowUpdateModal(false);
          setUpdateMode(null);
          speakText("Returned to artwork view.");
        }
        return;
      } else if (
        command.includes("create") ||
        command.includes("make") ||
        command.includes("new")
      ) {
        showCreateNewOptions();
        return;
      } else if (
        command.includes("describe") ||
        command.includes("tell me about") ||
        command.includes("what is this") ||
        command.includes("three") ||
        command.includes("3")
      ) {
        handleActionSelection(3);
        return;
      } else if (
        command.includes("update") ||
        command.includes("change") ||
        command.includes("modify") ||
        command.includes("one") ||
        command.includes("1")
      ) {
        handleActionSelection(1);
        return;
      } else if (
        command.includes("share") ||
        command.includes("link") ||
        command.includes("copy") ||
        command.includes("two") ||
        command.includes("2")
      ) {
        handleActionSelection(2);
        return;
      } else if (
        command.includes("menu") ||
        command.includes("options") ||
        command.includes("help")
      ) {
        playAudioMenu();
        return;
      } else if (
        command.includes("help") ||
        command.includes("what can i say")
      ) {
        speakText(
          "On the artwork screen, say 'update art', 'share link', 'describe again', or 'create new'. You can also tap once, twice, or three times for quick actions."
        );
        return;
      }
    }

    // If no specific command matched, show screen-specific help
    console.log("No specific command matched, showing screen-specific help");
    if (currentScreen === "reveal") {
      speakText(
        "I didn't understand that command. Say 'update art', 'share link', 'describe again', or 'create new'. Or say 'help' for more options."
      );
    } else if (currentScreen === "selection") {
      speakText(
        "Say 'default style' or 'accessible style' to choose your visual style. Say 'help' for more information."
      );
    } else if (currentScreen === "creation") {
      speakText(
        "Say 'start recording' to begin, 'stop recording' to finish, or 'back' to return. Say 'help' for more options."
      );
    }
  };

  // Handle button voice command activation
  const handleButtonVoiceCommand = (buttonType: string) => {
    setVoiceCommandActive(buttonType);
    playAccessibilityTone(392, 0.3);

    let commandText = "";
    switch (buttonType) {
      case "tryAgain":
        commandText = "Try Again";
        break;
      case "addInstruction":
        commandText = "Add Instruction";
        break;
      case "startNew":
        commandText = "Start Fresh";
        break;
      default:
        commandText = "this option";
    }

    speakText(
      `Voice command activated for ${commandText}. Say "yes" to confirm or "no" to cancel.`
    );

    // Temporarily override the recognition handler for confirmation
    const originalOnResult = recognitionRef.current.onresult;
    let confirmationReceived = false;

    recognitionRef.current.onresult = (event: any) => {
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        }
      }

      if (finalTranscript) {
        const command = finalTranscript.toLowerCase();
        if (
          command.includes("yes") ||
          command.includes("confirm") ||
          command.includes("ok") ||
          command.includes("do it")
        ) {
          if (!confirmationReceived) {
            confirmationReceived = true;
            switch (buttonType) {
              case "tryAgain":
                tryAgain();
                break;
              case "addInstruction":
                addInstruction();
                break;
              case "startNew":
                restartFlow();
                break;
            }
            speakText("Action confirmed. Executing now.");
          }
        } else if (
          command.includes("no") ||
          command.includes("cancel") ||
          command.includes("stop")
        ) {
          if (!confirmationReceived) {
            confirmationReceived = true;
            speakText("Action cancelled.");
          }
        }

        // Restore original handler after confirmation
        setTimeout(() => {
          recognitionRef.current.onresult = originalOnResult;
          setVoiceCommandActive(null);
        }, 100);
      }
    };

    // Timeout for voice command confirmation
    setTimeout(() => {
      if (!confirmationReceived) {
        recognitionRef.current.onresult = originalOnResult;
        setVoiceCommandActive(null);
        speakText("Voice command timed out. Please try again.");
      }
    }, 5000);
  };

  // Style Selection Functions
  const handleStyleHover = (style: string, isHovering: boolean) => {
    if (isHovering) {
      setHoveredStyle(style);

      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      if (autoSelectTimerRef.current) clearTimeout(autoSelectTimerRef.current);

      hoverTimerRef.current = setTimeout(() => {
        if (style === "Default Style") {
          speakText(
            "Default Style. For a full spectrum of colors and artistic nuance. Automatically selecting in 2 seconds."
          );
        } else if (style === "Accessible Style") {
          speakText(
            "Accessible Style. Designed with high contrast for visual clarity. Automatically selecting in 2 seconds."
          );
        }

        autoSelectTimerRef.current = setTimeout(() => {
          setAutoSelectingStyle(style);
          speakText(`Selected ${style}. Moving to creation screen.`);

          setTimeout(() => {
            handleStyleSelect(style);
          }, 1500);
        }, 2000);
      }, 500);
    } else {
      setHoveredStyle(null);
      setAutoSelectingStyle(null);
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      if (autoSelectTimerRef.current) clearTimeout(autoSelectTimerRef.current);
      if (speechSynthesisRef.current) {
        speechSynthesisRef.current.cancel();
      }
    }
  };

  const handleStyleSelect = (style: string) => {
    setSelectedStyle(style);
    playAccessibilityTone(523.25, 0.5);

    if (style === "Default Style") {
      document.body.className = "antialiased selected-default";
    } else if (style === "Accessible Style") {
      document.body.className = "antialiased selected-accessible";
    }

    setTimeout(() => {
      setCurrentScreen("creation");
    }, 400);
  };

  // Recording Functions
  const startRecording = () => {
    setIsRecording(true);
    setShowGestureOverlay(true);

    let time = 0;
    recordingTimerRef.current = setInterval(() => {
      time += 0.1;
      setRecordingTime(parseFloat(time.toFixed(1)));
    }, 100);

    speakText(
      "Recording started. You can now use voice commands. Say 'stop recording' to finish."
    );
  };

  const stopRecording = () => {
    setIsRecording(false);
    setShowGestureOverlay(false);
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
    }

    speakText("Recording stopped. Processing your sound into artwork.");

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setCurrentScreen("reveal");
    }, 3000);
  };

  const handleRecordingStart = (event: React.MouseEvent | React.TouchEvent) => {
    event.preventDefault();
    if (!isRecording) {
      startRecording();
    }
  };

  const handleRecordingEnd = () => {
    if (isRecording) {
      stopRecording();
    }
  };

  const handleOrbMouseLeave = () => {
    if (isRecording) {
      speakText("Left orb area. Stopping recording automatically.");
      stopRecording();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if ((event.key === "Enter" || event.key === " ") && !isRecording) {
      event.preventDefault();
      startRecording();
    }
  };

  const handleKeyUp = (event: React.KeyboardEvent) => {
    if ((event.key === "Enter" || event.key === " ") && isRecording) {
      event.preventDefault();
      stopRecording();
    }
  };

  // Reveal Screen Functions
  const handleRevealScreenTap = (event: React.MouseEvent) => {
    if (currentScreen !== "reveal") return;

    const target = event.target as HTMLElement;
    if (
      createNewButtonRef.current &&
      createNewButtonRef.current.contains(target)
    ) {
      return;
    }

    const currentTime = Date.now();
    const timeSinceLastTap = currentTime - lastTapTime;

    if (timeSinceLastTap > 500) {
      setTapCount(0);
    }

    const newTapCount = tapCount + 1;
    setTapCount(newTapCount);
    setLastTapTime(currentTime);

    setShowTapGestureIndicator(true);
    if (tapTimerRef.current) {
      clearTimeout(tapTimerRef.current);
    }
    tapTimerRef.current = setTimeout(() => {
      if (newTapCount === 1) {
        handleActionSelection(1);
      } else if (newTapCount === 2) {
        handleActionSelection(2);
      } else if (newTapCount >= 3) {
        handleActionSelection(3);
        setTapCount(0);
      }

      setTimeout(() => {
        setShowTapGestureIndicator(false);
      }, 1000);
    }, 300);
  };

  const handleActionSelection = (actionNumber: number) => {
    setAudioMenuActive(false);
    setShowTapGestureIndicator(false);

    switch (actionNumber) {
      case 1:
        updateArt();
        break;
      case 2:
        generateShareLink();
        break;
      case 3:
        describeArtwork();
        break;
      default:
        break;
    }

    playAccessibilityTone(523.25, 0.3);
  };

  const autoDescribeArtwork = () => {
    const description = `Your artwork has been created in the ${selectedStyle} style. It features flowing patterns of color that represent the ${recordingTime} second sound recording. The composition shows harmonious blends of digital brushstrokes creating an abstract visual symphony with vibrant ${
      selectedStyle === "Default Style"
        ? "purple and blue gradients"
        : "high contrast patterns"
    } that dance across the canvas.`;

    setArtDescription(description);

    setChatMessages((prev) => [
      ...prev,
      { id: Date.now(), text: description, type: "ai" },
    ]);

    speakText(description);

    setTimeout(() => {
      playAudioMenu();
    }, 8000);

    playAccessibilityTone(392, 0.6);
  };

  const playAudioMenu = () => {
    setAudioMenuActive(true);
    setShowTapGestureIndicator(true);

    const menuText =
      "Description complete. What would you like to do next? Say 'One' or tap once to Update the Art. Say 'Two' or tap twice to Generate a Share Link. Say 'Three' or tap three times to hear the description again. Hover over the Create New button for 2 seconds to automatically open create options.";

    speakText(menuText);

    if (tapTimerRef.current) {
      clearTimeout(tapTimerRef.current);
    }
    tapTimerRef.current = setTimeout(() => {
      setShowTapGestureIndicator(false);
      setAudioMenuActive(false);
    }, 10000);
  };

  const goBackToSelection = () => {
    setCurrentScreen("selection");
    setSelectedStyle("");
    document.body.className = "antialiased";
  };

  const showCreateNewOptions = () => {
    setShowCreateNewModal(true);
    speakText(
      "Create new options opened. Say 'Try New Artwork', 'Add Instruction', or 'Start Fresh'. Or say numbers: 'One' for Try New, 'Two' for Add Instruction, 'Three' for Start Fresh."
    );
  };

  const handleCreateNewHover = (isHovering: boolean) => {
    if (isHovering && currentScreen === "reveal") {
      if (createNewHoverTimerRef.current) {
        clearTimeout(createNewHoverTimerRef.current);
      }

      createNewHoverTimerRef.current = setTimeout(() => {
        showCreateNewOptions();
        speakText("Automatically opening create new options.");
      }, 2000);
    } else {
      if (createNewHoverTimerRef.current) {
        clearTimeout(createNewHoverTimerRef.current);
      }
    }
  };

  const restartFlow = () => {
    setShowCreateNewModal(false);
    setCurrentScreen("selection");
    setSelectedStyle("");
    setRecordingTime(0);
    setShowUpdateModal(false);
    setUpdateMode(null);
    setChatMessages([
      {
        id: 1,
        text: "Hello! I'm your art companion. I can describe your artwork, help you update it, or just chat about your creation. What would you like to explore?",
        type: "ai",
      },
    ]);
    setArtDescription("");
    setShareLink("");
    document.body.className = "antialiased";
  };

  const tryNewArtwork = () => {
    setShowCreateNewModal(false);
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: "I've created a brand new artwork for you! This one has different colors and patterns while keeping your creative essence.",
          type: "ai",
        },
      ]);
      playAccessibilityTone(523.25, 0.4);
      speakText(
        "Your new artwork has been created with fresh colors and patterns."
      );
    }, 2500);
  };

  const addNewInstruction = () => {
    setShowCreateNewModal(false);
    setUpdateMode("instruction");
    setShowUpdateModal(true);
  };

  const describeArtwork = () => {
    const description = `Your artwork has been created in the ${selectedStyle} style. It features flowing patterns of color that represent the ${recordingTime} second sound recording. The composition shows harmonious blends of digital brushstrokes creating an abstract visual symphony with vibrant ${
      selectedStyle === "Default Style"
        ? "purple and blue gradients"
        : "high contrast patterns"
    } that dance across the canvas.`;

    setArtDescription(description);

    setChatMessages((prev) => [
      ...prev,
      { id: Date.now(), text: description, type: "ai" },
    ]);

    speakText(description);

    playAccessibilityTone(392, 0.6);
  };

  const updateArt = () => {
    setShowUpdateModal(true);
    setUpdateMode(null);
  };

  const tryAgain = () => {
    setShowUpdateModal(false);
    setUpdateMode(null);

    setIsProcessing(true);

    playAccessibilityTone(523.25, 0.3);

    setTimeout(() => {
      setIsProcessing(false);
      setChatMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          text: "I've created a new version of your artwork with the same sound input. The colors have evolved while maintaining the original essence.",
          type: "ai",
        },
      ]);
      speakText(
        "New artwork version created with evolved colors and patterns."
      );
      playAccessibilityTone(523.25, 0.4);
    }, 2000);
  };

  const addInstruction = () => {
    setUpdateMode("instruction");
  };

  const startInstructionRecording = () => {
    setIsRecordingInstruction(true);
    setInstructionRecordingTime(0);
    setCapturedInstruction("");

    let time = 0;
    instructionRecordingTimerRef.current = setInterval(() => {
      time += 0.1;
      setInstructionRecordingTime(parseFloat(time.toFixed(1)));
    }, 100);

    speakText(
      "Recording started. Please speak your instruction for the artwork. Say 'stop' when you're finished."
    );
  };

  const stopInstructionRecording = () => {
    setIsRecordingInstruction(false);
    if (instructionRecordingTimerRef.current) {
      clearInterval(instructionRecordingTimerRef.current);
    }

    if (capturedInstruction.trim()) {
      speakText(
        `Instruction recorded: "${capturedInstruction}". Processing your artwork update.`
      );
      submitInstruction();
    } else {
      speakText("No instruction detected. Please try again.");
      setTimeout(() => {
        startInstructionRecording();
      }, 2000);
    }
  };

  const cancelInstructionRecording = () => {
    setIsRecordingInstruction(false);
    if (instructionRecordingTimerRef.current) {
      clearInterval(instructionRecordingTimerRef.current);
    }
    setCapturedInstruction("");
    setUpdateMode(null);
    speakText("Instruction recording cancelled.");
  };

  const submitInstruction = () => {
    let instructionToUse = "";

    if (instructionMethod === "text") {
      if (textInputRef.current) {
        instructionToUse = textInputRef.current.value.trim();
      }
    } else {
      instructionToUse = capturedInstruction;
    }

    if (instructionToUse.trim()) {
      setShowUpdateModal(false);
      setUpdateMode(null);
      setIsRecordingInstruction(false);

      setIsProcessing(true);

      setTimeout(() => {
        setIsProcessing(false);
        setChatMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            text: `I've updated your artwork with your instruction: "${instructionToUse}". The new version incorporates your creative direction while preserving the original sound essence.`,
            type: "ai",
          },
        ]);
        speakText(`Artwork updated with your instruction: ${instructionToUse}`);
        setCapturedInstruction("");
        if (textInputRef.current) {
          textInputRef.current.value = "";
        }
        playAccessibilityTone(523.25, 0.4);
      }, 2500);
    } else {
      speakText("Please provide an instruction before updating.");
    }
  };

  const generateShareLink = () => {
    const newShareLink = `https://echocanvas.art/share/${Math.random()
      .toString(36)
      .substr(2, 9)}`;
    setShareLink(newShareLink);
    setShowShareModal(true);

    setChatMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: "I've generated a shareable link for your artwork. You can copy it to share with others or save it for later.",
        type: "ai",
      },
      { id: Date.now() + 1, text: newShareLink, type: "ai" },
    ]);

    speakText("Share link generated and ready to copy.");
    playAccessibilityTone(659.25, 0.4);
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(shareLink).then(() => {
      setChatMessages((prev) => [
        ...prev,
        { id: Date.now(), text: "Link copied to clipboard!", type: "ai" },
      ]);
      speakText("Share link copied to clipboard.");
      setShowShareModal(false);
    });
  };

  const handleChatSend = () => {
    if (chatInputRef.current && chatInputRef.current.value.trim()) {
      const message = chatInputRef.current.value;
      setChatMessages((prev) => [
        ...prev,
        { id: Date.now(), text: message, type: "user" },
      ]);
      chatInputRef.current.value = "";

      setTimeout(() => {
        const responses = [
          "That's an interesting thought about your artwork! The way the colors interact really does create a sense of movement and emotion.",
          "I can see why you'd say that. The patterns in this piece reflect the unique frequencies of your original sound recording.",
          "Your observation highlights the beautiful complexity of sound-to-art transformation. Each element corresponds to different audio frequencies.",
          "That's a wonderful insight! The artwork captures both the rhythm and tone of your recording in visual form.",
        ];
        const response =
          responses[Math.floor(Math.random() * responses.length)];

        setChatMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, text: response, type: "ai" },
        ]);
        speakText(response);
      }, 1000);
    }
  };

  // Render Screens
  if (currentScreen === "welcome") {
    return (
      <WelcomeScreen 
        setCurrentScreen={setCurrentScreen}
        setIsLoaded={setIsLoaded}
      />
    );
  }

  if (currentScreen === "creation") {
    return (
      <CreationScreen
        selectedStyle={selectedStyle}
        isRecording={isRecording}
        recordingTime={recordingTime}
        showGestureOverlay={showGestureOverlay}
        showVoiceIndicator={showVoiceIndicator}
        voiceCommand={voiceCommand}
        isProcessing={isProcessing}
        goBackToSelection={goBackToSelection}
        startRecording={startRecording}
        stopRecording={stopRecording}
        handleRecordingStart={handleRecordingStart}
        handleRecordingEnd={handleRecordingEnd}
        handleOrbMouseLeave={handleOrbMouseLeave}
        handleKeyDown={handleKeyDown}
        handleKeyUp={handleKeyUp}
      />
    );
  }

  if (currentScreen === "reveal") {
    return (
      <RevealScreen
        selectedStyle={selectedStyle}
        recordingTime={recordingTime}
        showTapGestureIndicator={showTapGestureIndicator}
        showVoiceIndicator={showVoiceIndicator}
        voiceCommand={voiceCommand}
        audioMenuActive={audioMenuActive}
        tapCount={tapCount}
        chatMessages={chatMessages}
        showUpdateModal={showUpdateModal}
        showCreateNewModal={showCreateNewModal}
        showShareModal={showShareModal}
        isProcessing={isProcessing}
        updateMode={updateMode}
        instructionMethod={instructionMethod}
        isRecordingInstruction={isRecordingInstruction}
        instructionRecordingTime={instructionRecordingTime}
        capturedInstruction={capturedInstruction}
        voiceCommandActive={voiceCommandActive}
        shareLink={shareLink}
        chatInputRef={chatInputRef}
        textInputRef={textInputRef}
        createNewButtonRef={createNewButtonRef}
        handleRevealScreenTap={handleRevealScreenTap}
        handleActionSelection={handleActionSelection}
        showCreateNewOptions={showCreateNewOptions}
        handleCreateNewHover={handleCreateNewHover}
        handleChatSend={handleChatSend}
        setShowUpdateModal={setShowUpdateModal}
        setUpdateMode={setUpdateMode}
        setShowCreateNewModal={setShowCreateNewModal}
        setShowShareModal={setShowShareModal}
        setInstructionMethod={setInstructionMethod}
        setCapturedInstruction={setCapturedInstruction}
        tryAgain={tryAgain}
        addInstruction={addInstruction}
        startInstructionRecording={startInstructionRecording}
        stopInstructionRecording={stopInstructionRecording}
        cancelInstructionRecording={cancelInstructionRecording}
        submitInstruction={submitInstruction}
        tryNewArtwork={tryNewArtwork}
        addNewInstruction={addNewInstruction}
        restartFlow={restartFlow}
        generateShareLink={generateShareLink}
        copyShareLink={copyShareLink}
        handleButtonVoiceCommand={handleButtonVoiceCommand}
        describeArtwork={describeArtwork}
        updateArt={updateArt}
      />
    );
  }

  // Selection Screen (Default)
  return (
    <SelectionScreen
      isLoaded={isLoaded}
      showVoiceIndicator={showVoiceIndicator}
      voiceCommand={voiceCommand}
      handleStyleSelect={handleStyleSelect}
      handleStyleHover={handleStyleHover}
      hoveredStyle={hoveredStyle}
      autoSelectingStyle={autoSelectingStyle}
    />
  );
}

