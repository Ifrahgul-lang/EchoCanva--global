"use client";

interface CreationScreenProps {
  selectedStyle: string;
  isRecording: boolean;
  recordingTime: number;
  showGestureOverlay: boolean;
  showVoiceIndicator: boolean;
  voiceCommand: string;
  isProcessing: boolean;
  goBackToSelection: () => void;
  startRecording: () => void;
  stopRecording: () => void;
  handleRecordingStart: (event: React.MouseEvent | React.TouchEvent) => void;
  handleRecordingEnd: () => void;
  handleOrbMouseLeave: () => void;
  handleKeyDown: (event: React.KeyboardEvent) => void;
  handleKeyUp: (event: React.KeyboardEvent) => void;
}

export default function CreationScreen({
  selectedStyle,
  isRecording,
  recordingTime,
  showGestureOverlay,
  showVoiceIndicator,
  voiceCommand,
  isProcessing,
  goBackToSelection,
  startRecording,
  stopRecording,
  handleRecordingStart,
  handleRecordingEnd,
  handleOrbMouseLeave,
  handleKeyDown,
  handleKeyUp
}: CreationScreenProps) {
  return (
    <>
      {showGestureOverlay && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
          <div className="text-center text-white card p-8">
            <svg
              className="w-12 h-12 text-white mx-auto mb-4"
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
            <p className="text-lg font-medium">Recording in Progress</p>
            <p className="text-blue-200">Release to stop recording</p>
          </div>
        </div>
      )}

      {showVoiceIndicator && (
        <div className="voice-indicator">
          🎤 Listening... &quot;{voiceCommand}&quot;
        </div>
      )}

      <div
        className="min-h-screen flex flex-col items-center justify-center p-6 relative"
        style={{ animation: "fadeIn 0.5s ease-out" }}
        onMouseDown={handleRecordingStart}
        onTouchStart={handleRecordingStart}
        onMouseUp={handleRecordingEnd}
        onTouchEnd={handleRecordingEnd}
        onMouseLeave={handleRecordingEnd}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        tabIndex={0}
        role="button"
        aria-label={
          isRecording
            ? `Recording in progress. ${recordingTime} seconds. Release to stop recording.`
            : "Press and hold anywhere on screen to record sound. Release when finished."
        }
      >
        <div className="absolute top-6 left-6 card px-4 py-2">
          <p className="text-white text-sm font-medium">{selectedStyle}</p>
        </div>

        <button
          onClick={goBackToSelection}
          className="absolute top-6 right-6 card px-4 py-2 text-white hover:bg-white/10 transition-colors focus-ring hover-lift z-30"
        >
          ← Back
        </button>

        {isProcessing && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm">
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
              <h3 className="text-2xl font-bold mb-2">
                Creating Your Artwork
              </h3>
              <p className="text-blue-100 mb-4">
                Transforming your sound into visual magic...
              </p>
              <div className="w-48 h-1 bg-blue-400/30 rounded-full mx-auto overflow-hidden">
                <div className="w-full h-full bg-green-400 loading-line"></div>
              </div>
            </div>
          </div>
        )}

        <div className="text-center max-w-md z-20">
          <h1 className="text-3xl font-bold text-white mb-6">
            Create Your Sound Art
          </h1>

          <p className="text-blue-100 mb-8 leading-relaxed">
            Tap and hold anywhere to record your sound. The app will transform
            it into visual art.
          </p>

          <div
            className={`creation-orb mb-6 ${isRecording ? "recording" : ""}`}
            onMouseDown={handleRecordingStart}
            onTouchStart={handleRecordingStart}
            onMouseUp={handleRecordingEnd}
            onTouchEnd={handleRecordingEnd}
            onMouseLeave={handleOrbMouseLeave}
            role="button"
            aria-label={
              isRecording
                ? `Recording in progress. ${recordingTime} seconds. Release to stop or leave orb area to auto-stop.`
                : "Press and hold to record sound. Release when finished or leave orb area to auto-stop."
            }
            tabIndex={0}
          >
            {isRecording ? (
              <div className="flex items-center justify-center">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="waveform-bar"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            ) : (
              <svg
                className="w-14 h-14 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 016 0v6a3 3 0 01-3 3z"
                />
              </svg>
            )}
          </div>

          <div className="text-center mb-4">
            {isRecording ? (
              <div>
                <p className="text-green-300 text-lg font-medium mb-1">
                  Recording Sound...
                </p>
                <p className="text-blue-200 text-sm">
                  {recordingTime}s - Release when ready or leave orb area
                </p>
              </div>
            ) : (
              <p className="text-blue-200 text-lg">
                Press and hold anywhere to start
              </p>
            )}
          </div>

          <div className="card p-4 mt-6">
            <p className="text-blue-200 text-sm mb-2">
              💡 Voice Command: Say &quot;start recording&quot; to begin,
              &quot;stop recording&quot; to finish
            </p>
            <p className="text-blue-200 text-xs">
              Say &quot;stop when I leave the orb&quot; for auto-stop feature
            </p>
          </div>

          <div className="card p-4 mt-4 bg-yellow-500/20 border-yellow-400/40">
            <p className="text-yellow-200 text-sm font-medium mb-1">
              👆 Gesture Control Active
            </p>
            <p className="text-yellow-200 text-xs">
              Touch/hold anywhere on screen - no need to find the button!
            </p>
          </div>

          <div className="card p-4 mt-4 bg-green-500/20 border-green-400/40">
            <p className="text-green-300 text-sm font-medium mb-1">
              🎯 Auto-Stop Feature Active
            </p>
            <p className="text-green-200 text-xs">
              Recording stops automatically when you leave the orb area
            </p>
          </div>

          {!isRecording && (
            <div className="w-48 h-1 bg-blue-400/30 rounded-full mx-auto mt-4 overflow-hidden">
              <div className="w-full h-full bg-blue-300 loading-line"></div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
