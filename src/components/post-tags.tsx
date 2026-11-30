import { EyeOffIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import i18n from "@/i18n";
import type { Item } from "@/lib/db";
import { hideTag, setTopicHidden, unhideTag } from "@/lib/settings";
import { detectTopics, TOPICS, type TopicId } from "@/lib/topics";

/**
 * The post's topic (filled) and the feed's tags (outlined). Hover shows a hide icon;
 * click opens a small menu to hide every post with that topic or tag.
 */
export function PostTags({ item }: { item: Item }) {
  const { t } = useTranslation();
  const topics = detectTopics(item);
  // Skip tags that just repeat a topic badge ("Sport" next to Sport).
  const topicLabels = new Set(topics.map((topic) => TOPICS[topic].label.toLowerCase()));
  const tags = (item.categories ?? []).filter((tag) => !topicLabels.has(tag.toLowerCase()));
  if (!topics.length && !tags.length) return null;

  return (
    <div className="mt-3 flex flex-wrap items-center gap-1.5" aria-label={t("postTags.tags")}>
      {topics.map((topic) => (
        <HideMenu
          key={topic}
          label={TOPICS[topic].label}
          kind="topic"
          description={t("postTags.topicDescription")}
          onHide={() => hideTopic(topic)}
        />
      ))}
      {tags.map((tag) => (
        <HideMenu key={tag} label={tag} kind="tag" onHide={() => hideOneTag(tag)} />
      ))}
    </div>
  );
}

function HideMenu(props: {
  label: string;
  kind: "topic" | "tag";
  description?: string;
  onHide: () => void;
}) {
  const { t } = useTranslation();
  const isTopic = props.kind === "topic";
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Badge
          asChild
          variant="outline"
          // Topics and a feed's own tags look the same.
          className="text-muted-foreground hover:text-foreground group cursor-pointer font-normal"
        >
          <button type="button" title={props.description} aria-label={t("postTags.hideOptions", { label: props.label })}>
            {props.label}
            {/* Appears on hover and when the menu is open: a hint that clicking can hide it. */}
            <EyeOffIcon
              aria-hidden
              className="hidden opacity-70 group-hover:inline-block group-focus-visible:inline-block group-data-[state=open]:inline-block"
            />
          </button>
        </Badge>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        <DropdownMenuLabel className="text-muted-foreground text-xs font-normal">
          {isTopic ? t("postTags.topic") : t("postTags.feedTag")}
        </DropdownMenuLabel>
        <DropdownMenuItem onSelect={props.onHide}>
          <EyeOffIcon />
          <span className="truncate">
            {isTopic
              ? t("postTags.hideTopic", { label: props.label })
              : t("postTags.hideTag", { label: props.label })}
          </span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

async function hideTopic(topic: TopicId) {
  await setTopicHidden(topic, true);
  toast.success(i18n.t("postTags.hidingTopic", { label: TOPICS[topic].label }), {
    description: i18n.t("postTags.changeAnytime"),
    action: { label: i18n.t("postTags.undo"), onClick: () => void setTopicHidden(topic, false) },
    duration: 8000,
  });
}

async function hideOneTag(tag: string) {
  const added = await hideTag(tag);
  if (!added) {
    toast(i18n.t("postTags.alreadyHidden", { tag }));
    return;
  }
  toast.success(i18n.t("postTags.hidingTag", { tag }), {
    description: i18n.t("postTags.changeAnytime"),
    action: { label: i18n.t("postTags.undo"), onClick: () => void unhideTag(tag) },
    duration: 8000,
  });
}
