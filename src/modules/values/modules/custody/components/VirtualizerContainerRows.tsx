
interface VirtualizerContainerRowsProps {
  children: React.ReactNode;
  height?:  number;
}

export const VirtualizerContainerRows = ({ children, height }:VirtualizerContainerRowsProps) => {
  return (
    <div
      style={{
        height: `${height}px`,
      }}
    >
      {children}
    </div>
  )
}
