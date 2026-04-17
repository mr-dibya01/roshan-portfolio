import * as React from "react";
import { Group, Panel, Separator } from "react-resizable-panels";

interface ResizablePanelGroupProps extends React.ComponentProps<typeof Group> {}
interface ResizableHandleProps extends React.ComponentProps<typeof Separator> {
  withHandle?: boolean;
}

export const ResizablePanelGroup: React.FC<ResizablePanelGroupProps>;
export const ResizablePanel: typeof Panel;
export const ResizableHandle: React.FC<ResizableHandleProps>;
