"use client";

interface RevealScreenProps {
  selectedStyle: string;
  recordingTime: number;
  showTapGestureIndicator: boolean;
  showVoiceIndicator: boolean;
  voiceCommand: string;
  audioMenuActive: boolean;
  tapCount: number;
  chatMessages: Array<{ id: number; text: string; type: "ai" | "user" }>;
  showUpdateModal: boolean;
  showCreateNewModal: boolean;
  showShareModal: boolean;
  isProcessing: boolean;
  updateMode: string | null;
  instructionMethod: string;
  isRecordingInstruction: boolean;
  instructionRecordingTime: number;
  capturedInstruction: string;
  voiceCommandActive: string | null;
  shareLink: string;
  chatInputRef: React.RefObject<HTMLInputElement>;
  textInputRef: React.RefObject<HTMLTextAreaElement>;
  createNewButtonRef: React.RefObject<HTMLButtonElement>;
  handleRevealScreenTap: (event: React.MouseEvent) => void;
  handleActionSelection: (actionNumber: number) => void;
  showCreateNewOptions: () => void;
  handleCreateNewHover: (isHovering: boolean) => void;
  handleChatSend: () => void;
  setShowUpdateModal: (show: boolean) => void;
  setUpdateMode: (mode: string | null) => void;
  setShowCreateNewModal: (show: boolean) => void;
  setShowShareModal: (show: boolean) => void;
  setInstructionMethod: (method: string) => void;
  setCapturedInstruction: (instruction: string) => void;
  tryAgain: () => void;
  addInstruction: () => void;
  startInstructionRecording: () => void;
  stopInstructionRecording: () => void;
  cancelInstructionRecording: () => void;
  submitInstruction: () => void;
  tryNewArtwork: () => void;
  addNewInstruction: () => void;
  restartFlow: () => void;
  generateShareLink: () => void;
  copyShareLink: () => void;
  handleButtonVoiceCommand: (buttonType: string) => void;
  describeArtwork: () => void;
  updateArt: () => void;
}

export default function RevealScreen({
  selectedStyle,
  recordingTime,
  showTapGestureIndicator,
  showVoiceIndicator,
  voiceCommand,
  audioMenuActive,
  tapCount,
  chatMessages,
  showUpdateModal,
  showCreateNewModal,
  showShareModal,
  isProcessing,
  updateMode,
  instructionMethod,
  isRecordingInstruction,
  instructionRecordingTime,
  capturedInstruction,
  voiceCommandActive,
  shareLink,
  chatInputRef,
  textInputRef,
  createNewButtonRef,
  handleRevealScreenTap,
  handleActionSelection,
  showCreateNewOptions,
  handleCreateNewHover,
  handleChatSend,
  setShowUpdateModal,
  setUpdateMode,
  setShowCreateNewModal,
  setShowShareModal,
  setInstructionMethod,
  setCapturedInstruction,
  tryAgain,
  addInstruction,
  startInstructionRecording,
  stopInstructionRecording,
  cancelInstructionRecording,
  submitInstruction,
  tryNewArtwork,
  addNewInstruction,
  restartFlow,
  generateShareLink,
  copyShareLink,
  handleButtonVoiceCommand,
  describeArtwork,
  updateArt
}: RevealScreenProps) {
  return (
    <>
      {showTapGestureIndicator && (
        <div className="tap-gesture-indicator">
          <div className="tap-bubble">
            Tap {tapCount > 0 ? tapCount + " " : ""}detected!{" "}
            {audioMenuActive
              ? "Listening for commands..."
              : "Gesture control active"}
          </div>
        </div>
      )}

      {showVoiceIndicator && (
        <div className="voice-indicator">
          🎤 Listening... &quot;{voiceCommand}&quot;
        </div>
      )}

      <div
        className="min-h-screen flex flex-col"
        style={{ animation: "fadeIn 0.5s ease-out" }}
        onClick={handleRevealScreenTap}
      >
        <div className="flex justify-between items-center p-6">
          <div className="card px-4 py-2">
            <p className="text-white text-sm font-medium">{selectedStyle}</p>
          </div>

          <button
            ref={createNewButtonRef}
            onClick={showCreateNewOptions}
            onMouseEnter={() => handleCreateNewHover(true)}
            onMouseLeave={() => handleCreateNewHover(false)}
            className="create-new-btn card px-4 py-2 text-white hover:bg-white/10 transition-colors focus-ring hover-lift"
            aria-label="Create New Artwork. Hover for 2 seconds to automatically open create options."
          >
            Create New
          </button>
        </div>

        <div
          className={`art-display mx-6 mt-4 mb-6 ${
            audioMenuActive ? "border-2 border-purple-400" : ""
          }`}
        >
          <div className="text-center text-white">
            <h2 className="text-2xl font-bold mb-4">Your Sound Artwork</h2>
            <p className="text-blue-100">
              Created from {recordingTime} seconds of sound
            </p>
            <div className="mt-4 text-sm text-blue-200">
              {selectedStyle} • {new Date().toLocaleDateString()}
            </div>
            {audioMenuActive && (
              <div className="mt-6 p-4 bg-purple-500/20 rounded-lg border border-purple-400/40">
                <p className="text-purple-200 font-semibold mb-2">
                  🎧 Audio Menu Active
                </p>
                <p className="text-purple-100 text-sm">
                  Say &quot;One&quot;, &quot;Two&quot;, or &quot;Three&quot; •
                  Tap 1-3 times • Hover over Create New for 2 seconds
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="action-bar">
          <button
            onClick={() => handleActionSelection(1)}
            className="action-btn card hover-lift focus-ring"
            aria-label="Update Art - Modify or regenerate your artwork. Say 'One' or tap once."
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
          </button>

          <button
            onClick={() => handleActionSelection(3)}
            className="action-btn card hover-lift focus-ring"
            aria-label="Describe My Art - Get a detailed description of your artwork. Say 'Three' or tap three times."
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </button>

          <button
            onClick={() => handleActionSelection(2)}
            className="action-btn card hover-lift focus-ring"
            aria-label="Generate Share Link - Create a shareable link for your artwork. Say 'Two' or tap twice."
          >
            <svg
              className="w-6 h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
              />
            </svg>
          </button>
        </div>

        <div className="card mx-6 mb-4 p-4">
          <h4 className="text-white font-semibold mb-2 text-center">
            🎯 Multiple Control Methods:
          </h4>
          <div className="grid grid-cols-1 gap-2 text-xs text-blue-200">
            <div className="flex justify-between">
              <span>👆 Tap Once</span>
              <span>Update Art</span>
            </div>
            <div className="flex justify-between">
              <span>👆👆 Tap Twice</span>
              <span>Share Link</span>
            </div>
            <div className="flex justify-between">
              <span>👆👆👆 Tap Three Times</span>
              <span>Describe Again</span>
            </div>
            <div className="flex justify-between">
              <span>🖱️ Hover Create New (2s)</span>
              <span>Auto-open Create Options</span>
            </div>
          </div>
        </div>

        <div className="card mx-6 mt-4 mb-6 flex-1 flex flex-col hover-lift">
          <div className="p-4 border-b border-white/10">
            <h3 className="text-white font-semibold">Art Companion</h3>
          </div>

          <div className="chat-window flex-1 p-4 flex flex-col">
            {chatMessages.map((message) => (
              <div
                key={message.id}
                className={`chat-message ${
                  message.type === "ai" ? "chat-ai" : "chat-user"
                }`}
              >
                <p className="text-white text-sm">{message.text}</p>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-white/10 flex gap-2">
            <input
              ref={chatInputRef}
              type="text"
              placeholder="Ask about your artwork..."
              className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
              onKeyPress={(e) => {
                if (e.key === "Enter") handleChatSend();
              }}
            />
            <button
              onClick={handleChatSend}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors focus-ring"
            >
              Send
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showUpdateModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50"
          style={{ animation: "overlayIn 0.3s ease-out" }}
          onClick={() => {
            setShowUpdateModal(false);
            setUpdateMode(null);
            setCapturedInstruction("");
          }}
        >
          <div
            className="card p-8 max-w-md w-full voice-instruction-container"
            style={{ animation: "modalIn 0.3s ease-out" }}
            onClick={(e) => e.stopPropagation()}
          >
            {isRecordingInstruction && (
              <div className="listening-indicator text-center mb-6">
                🎤 Recording Instruction... {instructionRecordingTime}s
              </div>
            )}

            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
              Update Your Art
            </h2>

            {updateMode === "instruction" ? (
              <div className="space-y-6">
                <div className="tab-container">
                  <div
                    className={`tab ${
                      instructionMethod === "text" ? "active" : ""
                    }`}
                    onClick={() => setInstructionMethod("text")}
                  >
                    📝 Text Input
                  </div>
                  <div
                    className={`tab ${
                      instructionMethod === "mic" ? "active" : ""
                    }`}
                    onClick={() => setInstructionMethod("mic")}
                  >
                    🎤 Voice Input
                  </div>
                </div>

                {instructionMethod === "text" ? (
                  <div className="space-y-4">
                    <p className="text-gray-600 text-center mb-4">
                      Type your instruction for the artwork:
                    </p>

                    <div className="text-input-container">
                      <textarea
                        ref={textInputRef}
                        className="text-input"
                        placeholder="Describe how you want to update your artwork..."
                        rows={4}
                      />
                    </div>

                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={submitInstruction}
                        className="btn-primary flex-1 py-3 rounded-lg font-medium focus-ring hover-lift"
                      >
                        Update Art
                      </button>
                      <button
                        onClick={() => setUpdateMode(null)}
                        className="card text-gray-600 flex-1 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors focus-ring hover-lift"
                      >
                        Back
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <p className="text-gray-600 text-center mb-4">
                      {isRecordingInstruction
                        ? `Recording... ${instructionRecordingTime}s - Say "stop" when finished`
                        : "Describe how you want to update your artwork using your voice"}
                    </p>

                    <div
                      className={`instruction-display ${
                        isRecordingInstruction ? "recording" : ""
                      }`}
                    >
                      {capturedInstruction ? (
                        <p className="instruction-text">
                          {capturedInstruction}
                        </p>
                      ) : (
                        <p className="instruction-text instruction-placeholder">
                          {isRecordingInstruction
                            ? "Listening for your instruction..."
                            : "Your instruction will appear here when you start speaking"}
                        </p>
                      )}
                    </div>

                    <div className="text-center">
                      {isRecordingInstruction ? (
                        <button
                          onClick={stopInstructionRecording}
                          className="mic-button-large recording focus-ring"
                        >
                          <svg
                            className="w-8 h-8 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </button>
                      ) : (
                        <button
                          onClick={startInstructionRecording}
                          className="mic-button-large focus-ring hover-lift"
                        >
                          <svg
                            className="w-8 h-8 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 016 0v6a3 3 0 01-3 3z"
                            />
                          </svg>
                        </button>
                      )}
                    </div>

                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={submitInstruction}
                        disabled={!capturedInstruction.trim()}
                        className={`flex-1 py-3 rounded-lg font-medium focus-ring hover-lift ${
                          capturedInstruction.trim()
                            ? "btn-primary"
                            : "bg-gray-300 text-gray-500 cursor-not-allowed"
                        }`}
                      >
                        Update Art
                      </button>
                      <button
                        onClick={() => {
                          setUpdateMode(null);
                          setCapturedInstruction("");
                        }}
                        className="card text-gray-600 flex-1 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors focus-ring hover-lift"
                      >
                        Back
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <p className="text-gray-600 mb-6 text-center">
                  How would you like to update this piece?
                </p>

                <div className="space-y-4">
                  <button
                    onClick={tryAgain}
                    onMouseDown={() => handleButtonVoiceCommand("tryAgain")}
                    className={`voice-command-btn card p-6 text-left w-full hover-lift focus-ring group ${
                      voiceCommandActive === "tryAgain"
                        ? "voice-command-active"
                        : ""
                    }`}
                  >
                    <h3 className="text-gray-800 font-semibold text-lg mb-2">
                      Try Again
                    </h3>
                    <p className="text-gray-600">
                      Generate a new version using the same sound.
                    </p>
                    <p className="text-blue-500 text-xs mt-2">
                      🎤 Hold click + say &quot;yes&quot; for voice command
                    </p>
                  </button>

                  <button
                    onClick={addInstruction}
                    onMouseDown={() =>
                      handleButtonVoiceCommand("addInstruction")
                    }
                    className={`voice-command-btn card p-6 text-left w-full hover-lift focus-ring group border-2 border-purple-400 ${
                      voiceCommandActive === "addInstruction"
                        ? "voice-command-active"
                        : ""
                    }`}
                  >
                    <h3 className="text-purple-800 font-semibold text-lg mb-2">
                      Add Instruction
                    </h3>
                    <p className="text-purple-600">
                      Guide the next version with your text or voice command.
                    </p>
                    <p className="text-purple-500 text-xs mt-2">
                      🎤 Hold click + say &quot;yes&quot; for voice command
                    </p>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {showCreateNewModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50"
          style={{ animation: "overlayIn 0.3s ease-out" }}
          onClick={() => setShowCreateNewModal(false)}
        >
          <div
            className="card p-8 max-w-md w-full"
            style={{ animation: "modalIn 0.3s ease-out" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Create New Artwork
            </h2>

            <p className="text-gray-600 mb-6">
              Choose how you want to create your next masterpiece:
            </p>

            <div className="space-y-4">
              <button
                onClick={tryNewArtwork}
                className="voice-command-btn card p-6 text-left w-full hover-lift focus-ring group bg-blue-50 border-blue-200"
              >
                <h3 className="text-blue-800 font-semibold text-lg mb-2">
                  Try New Artwork
                </h3>
                <p className="text-blue-600">
                  Create a completely new artwork with different patterns and
                  colors
                </p>
              </button>

              <button
                onClick={addNewInstruction}
                className="voice-command-btn card p-6 text-left w-full hover-lift focus-ring group bg-purple-50 border-purple-200"
              >
                <h3 className="text-purple-800 font-semibold text-lg mb-2">
                  Add Instruction
                </h3>
                <p className="text-purple-600">
                  Guide the creation with your specific instructions and
                  preferences
                </p>
              </button>

              <button
                onClick={restartFlow}
                onMouseDown={() => handleButtonVoiceCommand("startNew")}
                className={`voice-command-btn card p-6 text-left w-full hover-lift focus-ring group bg-green-50 border-green-200 ${
                  voiceCommandActive === "startNew"
                    ? "voice-command-active"
                    : ""
                }`}
              >
                <h3 className="text-green-800 font-semibold text-lg mb-2">
                  Start Fresh
                </h3>
                <p className="text-green-600">
                  Go back to the beginning and choose a new style
                </p>
                <p className="text-green-500 text-xs mt-2">
                  🎤 Hold click + say &quot;yes&quot; for voice command
                </p>
              </button>
            </div>

            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="text-yellow-800 font-semibold mb-2 text-center">
                🎤 Voice Commands Available
              </h4>
              <div className="grid grid-cols-1 gap-1 text-sm text-yellow-700">
                <div className="flex justify-between">
                  <span>
                    Say &quot;Try New Artwork&quot; or &quot;One&quot;
                  </span>
                  <span>→ Try New Artwork</span>
                </div>
                <div className="flex justify-between">
                  <span>
                    Say &quot;Add Instruction&quot; or &quot;Two&quot;
                  </span>
                  <span>→ Add Instruction</span>
                </div>
                <div className="flex justify-between">
                  <span>
                    Say &quot;Start Fresh&quot; or &quot;Three&quot;
                  </span>
                  <span>→ Start Fresh</span>
                </div>
                <div className="flex justify-between">
                  <span>Hold click + say &quot;yes&quot;</span>
                  <span>→ Voice command buttons</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {showShareModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50"
          style={{ animation: "overlayIn 0.3s ease-out" }}
          onClick={() => setShowShareModal(false)}
        >
          <div
            className="card p-8 max-w-md w-full"
            style={{ animation: "modalIn 0.3s ease-out" }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              Share Your Artwork
            </h2>

            <p className="text-blue-100 mb-4">
              Your artwork is now available at:
            </p>

            <div className="bg-white/10 border border-white/20 rounded-lg p-4 mb-6">
              <p className="text-white font-mono text-sm break-all">
                {shareLink}
              </p>
            </div>

            <button
              onClick={copyShareLink}
              className="btn-primary w-full py-3 rounded-lg font-medium focus-ring hover-lift"
            >
              Copy Link to Clipboard
            </button>
          </div>
        </div>
      )}

      {isProcessing && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="text-center text-white card p-8 max-w-md mx-4">
            <svg
              className="w-16 h-16 text-green-400 mx-auto mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <h3 className="text-2xl font-bold mb-2">Updating Your Artwork</h3>
            <p className="text-blue-100 mb-4">
              Applying your changes and creating new variations...
            </p>
            <div className="w-48 h-1 bg-blue-400/30 rounded-full mx-auto overflow-hidden">
              <div className="w-full h-full bg-green-400 loading-line"></div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
