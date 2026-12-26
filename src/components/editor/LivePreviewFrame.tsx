import React from 'react';
import { PreviewViewport } from '../../types';

interface LivePreviewFrameProps {
  html: string;
  viewport: PreviewViewport;
  title?: string;
}

const VIEWPORT_WIDTH: Record<PreviewViewport, string> = {
  desktop: '100%',
  tablet: '768px',
  mobile: '390px',
};

export const LivePreviewFrame: React.FC<LivePreviewFrameProps> = ({
  html,
  viewport,
  title = 'Live website preview',
}) => {
  return (
    <div className="w-full h-full flex justify-center items-stretch overflow-auto bg-neutral-200/70 dark:bg-slate-950 p-2 sm:p-4">
      <div
        className="h-full min-h-[420px] sm:min-h-[520px] bg-white shadow-lg border border-neutral-300/80 dark:border-slate-700 overflow-hidden transition-all duration-200 ease-out"
        style={{
          width: VIEWPORT_WIDTH[viewport],
          maxWidth: '100%',
          borderRadius: viewport === 'desktop' ? '6px' : '16px',
        }}
      >
        <iframe
          title={title}
          srcDoc={html}
          sandbox="allow-scripts allow-forms allow-downloads allow-popups allow-popups-to-escape-sandbox"
          className="w-full h-full border-0 bg-white block"
        />
      </div>
    </div>
  );
};
