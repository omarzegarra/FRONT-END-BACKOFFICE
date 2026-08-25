export interface BaseStep {
  path?: string;
  isCompleted: boolean;
  storeName: string;
  title: string;
  shouldShow?: string;
}
