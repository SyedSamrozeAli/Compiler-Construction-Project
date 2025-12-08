import { useRef, useEffect, useState } from "react";

export default function ResizableDivider({ editorHeight, setEditorHeight }) {
  const dividerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;

      const container = dividerRef.current?.parentElement;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const newHeight = ((e.clientY - rect.top) / rect.height) * 100;

      // Constrain between 20% and 80%
      if (newHeight > 20 && newHeight < 80) {
        setEditorHeight(newHeight);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, setEditorHeight]);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  return (
    <div
      ref={dividerRef}
      className="resizable-divider"
      onMouseDown={handleMouseDown}
      title="Drag to resize editor and outputs"
    />
  );
}
