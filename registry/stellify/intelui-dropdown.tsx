import { type FC } from "react"
import { Plus, Zap } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import InteluiConversationList from "@/components/intelui/intelui-conversation-list"
import type {
  InteluiAction,
  InteluiConversation,
} from "@/components/intelui/intelui-types"

export interface InteluiDropdownLabels {
  modeLabel: string
  modeDescription: string
  actions: string
  conversations: string
  newConversation: string
  emptyHistory: string
  deleteConversation: string
}

export interface InteluiDropdownProps {
  active: boolean
  onToggle: (on: boolean) => void
  /** Module quick actions (already localized labels). */
  actions: InteluiAction[]
  onRunAction: (id: string) => void
  history: InteluiConversation[]
  onOpenConversation: (id: string) => void
  onDeleteConversation: (id: string) => void
  onNewConversation: () => void
  labels: InteluiDropdownLabels
}

/**
 * Assistant popover content, in two labelled groups: Actions (mono-caps header,
 * Zap rows) and Conversations (mono-caps header, deletable history rows), plus the
 * intelUI switch. Engine-/i18n-agnostic — data + copy via props.
 */
const InteluiDropdown: FC<InteluiDropdownProps> = ({
  active,
  onToggle,
  actions,
  onRunAction,
  history,
  onOpenConversation,
  onDeleteConversation,
  onNewConversation,
  labels,
}) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-start justify-between gap-3">
      <div className="flex flex-col">
        <label htmlFor="intelui-mode-switch" className="text-sm font-medium text-foreground">
          {labels.modeLabel}
        </label>
        <span className="text-xs text-muted-foreground">{labels.modeDescription}</span>
      </div>
      <Switch
        id="intelui-mode-switch"
        checked={active}
        onCheckedChange={onToggle}
        aria-label={labels.modeLabel}
      />
    </div>

    {actions.length > 0 && (
      <div className="border-t border-border pt-2">
        <p className="px-1 pb-1 font-mono text-[11px] uppercase tracking-(--tracking-mono-caps) text-muted-foreground">
          {labels.actions}
        </p>
        <ul className="flex flex-col gap-0.5">
          {actions.map((a) => (
            <li key={a.id}>
              <button
                type="button"
                onClick={() => onRunAction(a.id)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm",
                  "text-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
                  "",
                )}
              >
                <Zap className="h-4 w-4 shrink-0 text-primary" aria-hidden />
                <span className="truncate">{a.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    )}

    <div className="border-t border-border pt-2">
      <div className="flex items-center justify-between gap-2 px-1 pb-1">
        <p className="font-mono text-[11px] uppercase tracking-(--tracking-mono-caps) text-muted-foreground">
          {labels.conversations}
        </p>
        <button
          type="button"
          onClick={onNewConversation}
          aria-label={labels.newConversation}
          title={labels.newConversation}
          className={cn(
            "flex h-6 w-6 shrink-0 items-center justify-center rounded-md",
            "text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground",
            "",
          )}
        >
          <Plus className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <InteluiConversationList
        conversations={history}
        emptyLabel={labels.emptyHistory}
        deleteLabel={labels.deleteConversation}
        onSelect={onOpenConversation}
        onDelete={onDeleteConversation}
      />
    </div>
  </div>
)

export default InteluiDropdown
export { InteluiDropdown }
