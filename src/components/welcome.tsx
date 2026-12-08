import type { ComponentType, SVGProps } from "react";
import { Trans, useTranslation } from "react-i18next";
import {
  BookOpenIcon,
  BotOffIcon,
  CompassIcon,
  EyeOffIcon,
  HardDriveIcon,
  WandSparklesIcon,
  UserRoundXIcon,
} from "lucide-react";
import { Acknowledgement } from "@/components/acknowledgement";
import { Logo } from "@/components/logo";
import { RestoreBackupButton } from "@/components/backup-section";
import { ImportOpmlButton } from "@/components/opml-section";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

/** Step-by-step help for bringing feeds over from other readers. */
const MOVING_GUIDE = "https://github.com/ba1234scx234s/driftpost/blob/main/docs/MOVING.md";

/** Each point's title and text are under welcome.points.<id> in the language files. */
const POINTS = [
  { icon: UserRoundXIcon, id: "noAccount" },
  { icon: HardDriveIcon, id: "noServer" },
  { icon: EyeOffIcon, id: "noAds" },
  { icon: WandSparklesIcon, id: "noAlgorithm" },
  { icon: BotOffIcon, id: "noAi" },
  { icon: BookOpenIcon, id: "calm" },
] as const satisfies { icon: ComponentType<SVGProps<SVGSVGElement>>; id: string }[];

/** What someone sees before they follow anything. */
export function Welcome({
  onDiscover,
  onOpenMenu,
}: {
  onDiscover: () => void;
  /** On phones the address box is inside the menu: this opens it. */
  onOpenMenu?: () => void;
}) {
  const { t } = useTranslation();
  return (
    <ScrollArea className="min-h-0 flex-1">
      {/* Sized by the space the page has (not the window), so it widens to three columns on big screens. */}
      <div className="@container">
        <div className="mx-auto flex max-w-xl flex-col gap-8 px-6 py-12 sm:py-16 @4xl:max-w-5xl @4xl:gap-10 @4xl:py-20">
          <div className="flex flex-col gap-3">
            <Logo className="size-10" aria-hidden title="" />
            <h2 className="font-heading text-2xl font-semibold tracking-tight @4xl:text-3xl">{t("welcome.heading")}</h2>
            <p className="text-muted-foreground">{t("welcome.tagline")}</p>
          </div>

          <ul className="grid gap-5 @lg:grid-cols-2 @4xl:grid-cols-3 @4xl:gap-x-10 @4xl:gap-y-8">
            {POINTS.map(({ icon: Icon, id }) => (
              <li key={id} className="flex gap-3">
                <Icon className="text-muted-foreground mt-0.5 size-5 shrink-0" aria-hidden />
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-medium">{t(`welcome.points.${id}.title`)}</p>
                  <p className="text-muted-foreground text-sm">{t(`welcome.points.${id}.text`)}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <Button onClick={onDiscover}>
                <CompassIcon />
                {t("welcome.discover")}
              </Button>
              <ImportOpmlButton label={t("welcome.importOpml")} />
              <RestoreBackupButton label={t("welcome.restoreBackup")} />
            </div>
            <p className="text-muted-foreground text-sm">
              <Trans
                i18nKey="welcome.moving"
                components={{
                  guide: (
                    <a
                      href={MOVING_GUIDE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground underline underline-offset-4"
                    />
                  ),
                }}
              />
            </p>
            {/* On phones the address box is tucked into the menu. */}
            {onOpenMenu && (
              <p className="text-muted-foreground text-sm">
                <Trans
                  i18nKey="welcome.openMenu"
                  components={{
                    menu: (
                      <button
                        type="button"
                        onClick={onOpenMenu}
                        className="text-foreground underline underline-offset-4"
                      />
                    ),
                  }}
                />
              </p>
            )}
          </div>

          <div className="text-muted-foreground flex flex-col gap-3 border-t pt-4 text-sm">
            <Acknowledgement />
          </div>
        </div>
      </div>
    </ScrollArea>
  );
}
