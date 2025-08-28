export default function Chat() {
  return (
    <>
      {/* Top Bar */}
      <header className="bg-card border-b border-border px-6 py-4">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Secure Chat</h2>
            <p className="text-sm text-muted-foreground">Encrypted real-time communication</p>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="flex-1 overflow-auto p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold text-foreground mb-4">Chat Interface</h3>
            <p className="text-muted-foreground mb-8">
              The secure chat widget is available in the bottom-right corner of all pages.
              Click the chat button to start an encrypted conversation with our support team.
            </p>
            <div className="bg-muted/50 rounded-lg p-8 text-muted-foreground">
              Chat widget is accessible from the floating button in the bottom-right corner
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
