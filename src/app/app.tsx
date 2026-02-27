import { useState } from "react";
import GridLayout, { type Layout, type LayoutItem } from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { WidgetSelector } from "../widgets/widget-selector/widget-selector";
import { Clock } from "../widgets/clock/clock";

// Маппинг идентификаторов виджетов на соответствующие компоненты
const widgetComponents: Record<string, React.ComponentType> = {
  clock: Clock,
};

// Начальная раскладка для всех возможных виджетов
const initialLayout: Layout = [
  { i: "clock", x: 0, y: 5, w: 3, h: 3, minW: 3, minH: 3 },
];

// Список виджетов с человеческими названиями
const availableWidgets = [{ id: "clock", name: "Часы" }];

export const App = () => {
  const [layout, setLayout] = useState<Layout>(initialLayout);
  const [visible, setVisible] = useState<Record<string, boolean>>(
    Object.fromEntries(availableWidgets.map((w) => [w.id, true])),
  );

  const handleToggle = (id: string, show: boolean) => {
    setVisible((prev) => {
      const newVisible = { ...prev, [id]: show };

      const currentLayoutMap = new Map(layout.map((item) => [item.i, item]));

      const newLayout: LayoutItem[] = [];

      initialLayout.forEach((initialItem) => {
        if (newVisible[initialItem.i]) {
          const existing = currentLayoutMap.get(initialItem.i);
          newLayout.push(existing || initialItem);
        }
      });

      setLayout(newLayout);
      return newVisible;
    });
  };

  const resetLayout = () => {
    setLayout(initialLayout);
    setVisible(Object.fromEntries(availableWidgets.map((w) => [w.id, true])));
  };

  return (
    <div>
      <h1>WidgetWall</h1>

      <WidgetSelector
        widgets={availableWidgets}
        visible={visible}
        onToggle={handleToggle}
      />

      <button onClick={resetLayout}>Reset layout</button>

      <GridLayout width={1200}>
        {layout.map((item) => {
          const Component = widgetComponents[item.i];
          return <div key={item.i}>{Component ? <Component /> : item.i}</div>;
        })}
      </GridLayout>
    </div>
  );
};
