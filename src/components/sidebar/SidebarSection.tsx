import type { SidebarSectionProps } from '../../types/layout.types';

const SidebarSection: React.FC<SidebarSectionProps> = ({
  title,
  children,
  showBorder = true,
}) => {
  return (
    <section
      className={`flex flex-col gap-3 items-start w-full mt-6 ${showBorder ? 'pb-5 border-b-2 border-solid border-b-rose-200' : 'w-full'}`}
    >
      <h3 className="text-base text-slate-600">{title}</h3>
      <div className="flex flex-col gap-3 w-full">{children}</div>
    </section>
  );
};

export default SidebarSection;
