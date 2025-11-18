import { WidgetItem } from "./WidgetItem";

const widgets = [
  { id: 1, title: "Widget 1" },
  { id: 2, title: "Widget 2" },
  { id: 3, title: "Widget 3" },
];

export const WidgetGrid = () => {
  return (
    <div className="px-6 pt-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {widgets.map((widget) => (
          <WidgetItem key={widget.id} />
        ))}
      </div>
    </div>
  );
};
