import type { HeaderProps } from '../../types/layout.types';

const Header: React.FC<HeaderProps> = ({
  icon,
  title,
  description,
  additionalContent,
}) => {
  return (
    <header className="flex flex-wrap gap-4 sm:gap-8 justify-between items-start sm:items-center px-0 md:px-2.5 mb-4 md:mb-6 sm:mb-8">
      <section className="flex flex-col gap-y-1.5 sm:gap-y-2 self-stretch my-auto min-w-60 max-md:max-w-full">
        <div className="flex gap-2 sm:gap-2.5 items-center self-start font-medium text-stone-950">
          {icon && <span className="text-lg sm:text-xl">{icon}</span>}
          <h1 className="text-lg sm:text-2xl leading-snug text-stone-950">
            {title}
          </h1>
        </div>
        {description && (
          <p className="text-sm sm:text-base text-slate-600 max-md:max-w-full">
            {description}
          </p>
        )}
      </section>

      {additionalContent && (
        <aside className="w-full sm:w-auto mt-2 sm:mt-0">
          <div className="flex flex-wrap gap-2 items-center justify-start sm:justify-end">
            {additionalContent}
          </div>
        </aside>
      )}
    </header>
  );
};

export default Header;
