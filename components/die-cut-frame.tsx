type DieCutFrameProps = {
  inverted?: boolean;
  className?: string;
  innerClassName?: string;
  outlineClassName?: string;
  surfaceClassName?: string;
  shadowClassName?: string;
  children: React.ReactNode;
};

/*
 * Two nested chamfered layers: ink cut line, then the surface.
 * clip-path removes box-shadow, so the offset print shadow is a drop-shadow on the wrapper.
 */
export function DieCutFrame({
  inverted = false,
  className = "",
  innerClassName = "",
  outlineClassName = "bg-foreground",
  surfaceClassName,
  shadowClassName = "print-shadow sm:print-shadow-lg",
  children,
}: DieCutFrameProps) {
  const surface =
    surfaceClassName ??
    (inverted ? "bg-foreground text-background" : "bg-background text-foreground");

  return (
    <div className={`${shadowClassName} ${className}`}>
      <div
        className={`die-cut p-[2px] [--cut:13px] sm:[--cut:26px] ${outlineClassName}`}
      >
        <div
          className={`die-cut relative isolate overflow-hidden [--cut:12px] sm:[--cut:24px] ${surface} ${innerClassName}`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
