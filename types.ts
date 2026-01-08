
export interface SceneObject {
  scene_number: number;
  title: string;
  scene_description: {
    line: string;
  };
  prompt: string;
  voiceover: string;
  dialog: any[];
  slug: string;
  [key: string]: any;
}

export interface ExcelRow {
  ep: number;
  scenes: string;
  prompt: string;
  status: string;
  process: string;
}
