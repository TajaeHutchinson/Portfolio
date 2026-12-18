type DieCutFrameProps = {
  inverted?: boolean;
  className?: string;
  innerClassName?: string;
  children: React.ReactNode;
};

/*
 * Three nested chamfered layers: paper margin, ink cut line, then the surface.
 * clip-path removes box-shadow, so the offset print shadow is a drop-shadow on the wrapper.
 */
export function DieCutFrame({
  inverted = false,
  className = "",
  innerClassName = "",
  children,
}: DieCutFrameProps) {
  const surface = inverted
    ? "bg-foreground text-background"
    : "bg-background text-foreground";

  return (
    <div className={`print-shadow sm:print-shadow-lg ${className}`}>
      <div className="die-cut bg-background p-[3px] [--cut:14px] sm:p-[5px] sm:[--cut:28px]">
        <div className="die-cut bg-foreground p-[2px] [--cut:13px] sm:[--cut:26px]">
          <div
            className={`die-cut relative isolate overflow-hidden [--cut:12px] sm:[--cut:24px] ${surface} ${innerClassName}`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
