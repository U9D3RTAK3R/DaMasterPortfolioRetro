import { useRef, useCallback, useState, useEffect } from 'react';

interface WindowManagerProps {
  title: string;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onFocus: () => void;
  onUpdateState: (x: number, y: number, width: number, height: number) => void;
  isMaximized: boolean;
  children: React.ReactNode;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
}

export default function WindowManager({
  title,
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  onUpdateState,
  isMaximized,
  children,
  x,
  y,
  width,
  height,
  zIndex,
}: WindowManagerProps) {
  const [pos, setPos] = useState({ x, y });
  const [size, setSize] = useState({ width, height });

  useEffect(() => {
    if (!isMaximized) {
      setPos({ x, y });
      setSize({ width, height });
    }
  }, [x, y, width, height, isMaximized]);

  const latestRef = useRef({ x: pos.x, y: pos.y, w: size.width, h: size.height });
  latestRef.current = { x: pos.x, y: pos.y, w: size.width, h: size.height };

  const dragStartRef = useRef({ startX: 0, startY: 0, startPosX: 0, startPosY: 0 });

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.window-header-buttons, .win-btn')) return;
    if (isMaximized) return;
    onFocus();
    const cur = latestRef.current;
    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startPosX: cur.x,
      startPosY: cur.y,
    };

    const handleMouseMove = (ev: MouseEvent) => {
      const s = dragStartRef.current;
      setPos({
        x: s.startPosX + (ev.clientX - s.startX),
        y: s.startPosY + (ev.clientY - s.startY),
      });
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      const cur = latestRef.current;
      onUpdateState(cur.x, cur.y, cur.w, cur.h);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [onFocus, onUpdateState, isMaximized]);

  const handleResizeStart = useCallback((e: React.MouseEvent, edge: string) => {
    e.preventDefault();
    e.stopPropagation();
    const cur = latestRef.current;
    const startW = cur.w;
    const startH = cur.h;
    const startX = cur.x;
    const startY = cur.y;
    const initX = e.clientX;
    const initY = e.clientY;

    const handleMouseMove = (ev: MouseEvent) => {
      const dx = ev.clientX - initX;
      const dy = ev.clientY - initY;
      let newW = startW;
      let newH = startH;
      let newX = startX;
      let newY = startY;

      if (edge.includes('right')) newW = Math.max(300, startW + dx);
      if (edge.includes('left')) {
        newW = Math.max(300, startW - dx);
        newX = startX + (startW - newW);
      }
      if (edge.includes('bottom')) newH = Math.max(200, startH + dy);
      if (edge.includes('top')) {
        newH = Math.max(200, startH - dy);
        newY = startY + (startH - newH);
      }

      setSize({ width: newW, height: newH });
      if (newX !== startX || newY !== startY) setPos({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      const cur = latestRef.current;
      onUpdateState(cur.x, cur.y, cur.w, cur.h);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [onUpdateState]);

  const outerStyle: React.CSSProperties = isMaximized
    ? { zIndex }
    : {
        position: 'absolute',
        left: pos.x,
        top: pos.y,
        width: size.width,
        height: size.height,
        zIndex,
      };

  return (
    <div className={isMaximized ? 'window-container window-maximized' : 'window-container'} style={outerStyle}>
      <div className="window">
        <div className="window-header" onMouseDown={isMaximized ? undefined : handleMouseDown} onClick={onFocus}>
          <div className="window-header-buttons">
            <button className="win-btn close-btn" onClick={(e) => { e.stopPropagation(); onClose(); }} title="Close">✕</button>
            <button className="win-btn" onClick={(e) => { e.stopPropagation(); onMinimize(); }} title="Minimize">＿</button>
            <button className="win-btn" onClick={(e) => { e.stopPropagation(); onMaximize(); }} title={isMaximized ? 'Restore' : 'Maximize'}>{isMaximized ? '❐' : '□'}</button>
          </div>
          <span className="window-title">{title}</span>
        </div>
        <div className="window-content" onClick={onFocus}>{children}</div>
      </div>
      {!isMaximized && (
        <>
          <div className="resize-handle resize-n" onMouseDown={(e) => handleResizeStart(e, 'top')} />
          <div className="resize-handle resize-s" onMouseDown={(e) => handleResizeStart(e, 'bottom')} />
          <div className="resize-handle resize-w" onMouseDown={(e) => handleResizeStart(e, 'left')} />
          <div className="resize-handle resize-e" onMouseDown={(e) => handleResizeStart(e, 'right')} />
          <div className="resize-handle resize-nw" onMouseDown={(e) => handleResizeStart(e, 'top-left')} />
          <div className="resize-handle resize-ne" onMouseDown={(e) => handleResizeStart(e, 'top-right')} />
          <div className="resize-handle resize-sw" onMouseDown={(e) => handleResizeStart(e, 'bottom-left')} />
          <div className="resize-handle resize-se" onMouseDown={(e) => handleResizeStart(e, 'bottom-right')} />
        </>
      )}
    </div>
  );
}
