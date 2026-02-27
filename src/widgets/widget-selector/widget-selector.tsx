type WidgetSelectorProps = {
  widgets: { id: string; name: string }[];
  visible: Record<string, boolean>;
  onToggle: (id: string, checked: boolean) => void;
};

export const WidgetSelector = ({
  widgets,
  visible,
  onToggle,
}: WidgetSelectorProps) => {
  return (
    <div
      style={{
        marginBottom: "20px",
        padding: "10px",
        border: "1px solid #ccc",
        borderRadius: "4px",
      }}
    >
      <h3>Выберите виджеты для отображения:</h3>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {widgets.map((widget) => (
          <label
            key={widget.id}
            style={{ display: "flex", alignItems: "center", gap: "5px" }}
          >
            <input
              type="checkbox"
              checked={visible[widget.id] ?? true}
              onChange={(e) => onToggle(widget.id, e.target.checked)}
            />
            {widget.name}
          </label>
        ))}
      </div>
    </div>
  );
};
