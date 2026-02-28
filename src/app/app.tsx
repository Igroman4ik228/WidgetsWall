import GridLayout, { useContainerWidth, type Layout } from "react-grid-layout";
import { Clock } from "../widgets/clock/clock";
import { useState } from "react";

// Маппинг идентификаторов виджетов на соответствующие компоненты
const widgetComponents: Record<string, React.ComponentType> = {
  clock: Clock,
};

const initialLayout: Layout = [
  { i: "clock", x: 0, y: 0, w: 2, h: 2, minH: 2, minW: 2 },
];

export const App = () => {
  const { width, containerRef, mounted } = useContainerWidth();
  const [layout, setLayout] = useState<Layout>(
    (getFromLS("layouts") as Layout) || initialLayout,
  );

  const layoutChangeHandle = (layout: Layout) => {
    saveToLS("layouts", layout);
    setLayout(layout);
  };

  return (
    <>
      <h1>WidgetWall</h1>

      <div ref={containerRef}>
        {mounted && (
          <GridLayout
            layout={layout}
            width={width}
            dragConfig={{ bounded: true }}
            onLayoutChange={layoutChangeHandle}
          >
            {initialLayout.map((item) => {
              const Component = widgetComponents[item.i];
              return (
                <div key={item.i}>{Component ? <Component /> : item.i}</div>
              );
            })}
          </GridLayout>
        )}
      </div>
    </>
  );
};

function getFromLS(key: string) {
  let ls: Record<string, unknown> = {};
  if (localStorage) {
    try {
      ls = JSON.parse(localStorage.getItem("rgl-8") || "") || {};
    } catch {
      /*Ignore*/
    }
  }
  return ls[key];
}

function saveToLS(key: string, value: unknown) {
  if (localStorage) {
    localStorage.setItem(
      "rgl-8",
      JSON.stringify({
        [key]: value,
      }),
    );
  }
}
