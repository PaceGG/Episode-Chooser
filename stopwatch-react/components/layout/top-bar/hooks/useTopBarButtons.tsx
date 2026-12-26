import { useLongPress } from "@/hooks/useLongPress";
import { usePwaLifecycle } from "@/hooks/usePwaLifecycle";
import { TOP_BAR_BUTTONS } from "../topBar.config";
import { useTopBarActions } from "./useTopBarActions";

export default function useTopBarButtons() {
  const { openThemes, copyJson, showVersion } = useTopBarActions();
  const { canInstall, promptInstall } = usePwaLifecycle();
  const copyBind = useLongPress({
    onClick: copyJson,
    onLongPress: showVersion,
  });

  const bindings = {
    install: canInstall ? { onClick: promptInstall } : null,
    theme: { onClick: openThemes },
    copy: copyBind,
  };

  return TOP_BAR_BUTTONS.map(({ id, label, Button, Icon }) => {
    const buttonHandlers = bindings[id];
    if (!buttonHandlers) return null;

    return (
      <Button
        key={id}
        type="button"
        title={label}
        aria-label={label}
        {...buttonHandlers}
      >
        <Icon />
      </Button>
    );
  });
}
