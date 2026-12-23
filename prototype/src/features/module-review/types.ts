export interface ReviewIcon {
  id: string;
  label: string;
  labelZh?: string;
  group: string;
  source: string;
  meaning: string;
  art: string;
  markUrl?: string;
  priority?: boolean;
  revised?: boolean;
}

export interface WorkspaceDemo {
  ribbon: string[];
  tree: { label: string; detail: string; icon: string }[];
  initialTool: string;
  initialObject: number;
  scene: string;
  context: string;
  title: string;
}
