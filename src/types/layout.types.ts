export type SidebarSectionProps = {
  title: string;
  children: React.ReactNode;
  showBorder?: boolean;
};

export type SidebarItemProps = {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

export type HeaderProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  additionalContent?: React.ReactNode;
};
