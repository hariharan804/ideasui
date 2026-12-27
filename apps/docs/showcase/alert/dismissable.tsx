'use client';

import { useState } from 'react';
import { Alert, Button } from '@ideasui/react';

export function Dismissable() {
  const [showDeploy, setShowDeploy] = useState(true);
  const [showBeta, setShowBeta] = useState(true);

  const hasHidden = !showDeploy || !showBeta;

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      {showDeploy && (
        <Alert
          isDismissable
          className="shadow-xs"
          description="Version 2.4.0 is live across all global edge regions."
          isVisible={showDeploy}
          status="success"
          title="Deployment complete"
          variant="bordered"
          onClose={() => setShowDeploy(false)}
        />
      )}

      {showBeta && (
        <Alert
          isDismissable
          description="Try the new compact table density inside Workspace Preferences."
          isVisible={showBeta}
          status="info"
          title="Beta feature unlocked"
          variant="soft"
          onClose={() => setShowBeta(false)}
        />
      )}

      {hasHidden && (
        <div>
          <Button
            size="sm"
            variant="outline"
            onPress={() => {
              setShowDeploy(true);
              setShowBeta(true);
            }}
          >
            Restore dismissed alerts
          </Button>
        </div>
      )}
    </div>
  );
}
