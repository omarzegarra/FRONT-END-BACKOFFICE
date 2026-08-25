export interface TeamInfoSectionProps {
  teamVisible: boolean;
  title: string;
  description: string;
  onTeamVisibleChange: (visible: boolean) => void;
  onTitleChange: (title: string) => void;
  onDescriptionChange: (description: string) => void;
}
