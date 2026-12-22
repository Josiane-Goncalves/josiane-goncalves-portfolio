import { useTranslation } from "react-i18next";

import { HudPanel } from "../../components/HudPanel";
import { availability } from "../../data/professional";

export function AvailabilityPanel() {
  const { t } = useTranslation();

  return (
    <HudPanel
      bodyClassName="availability__body"
      className="availability"
      title={t("availability.title")}
      variant="system"
    >
      <dl className="availability__details">
        <div>
          <dt>{t("availability.rolesLabel")}</dt>
          <dd>
            <ul className="availability__tags">
              {availability.roles.map((role) => (
                <li key={role}>{t(`availability.roles.${role}`)}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt>{t("availability.workModesLabel")}</dt>
          <dd>
            <ul className="availability__tags">
              {availability.workModes.map((mode) => (
                <li key={mode}>{t(`availability.workModes.${mode}`)}</li>
              ))}
            </ul>
          </dd>
        </div>
        <div>
          <dt>{t("availability.locationLabel")}</dt>
          <dd className="availability__location">{availability.location}</dd>
        </div>
      </dl>
      <a className="availability__contact" href={availability.contactHref}>
        {t("availability.contactLabel")}
      </a>
    </HudPanel>
  );
}
