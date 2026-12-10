import { getPersonalizationTheme } from '@shared/personalization-themes';
import { useKartonState } from '@ui/hooks/use-karton';

/**
 * Which Y2K skin is active, if any. Reading the persisted theme id keeps the
 * decorative chrome in sync with the CSS token swap without prop drilling.
 */
function useActiveY2kTheme() {
  const themeId = useKartonState((s) => s.globalConfig.personalizationThemeId);
  return getPersonalizationTheme(themeId).y2k;
}

function Y2kPenguinAvatar() {
  return (
    <span className="y2k-avatar" aria-hidden="true">
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" role="presentation">
        <rect x="4" y="1" width="8" height="1" fill="#1b1b1b" />
        <rect x="2" y="2" width="12" height="2" fill="#1b1b1b" />
        <rect x="1" y="4" width="14" height="7" fill="#1b1b1b" />
        <rect x="2" y="11" width="12" height="2" fill="#1b1b1b" />
        <rect x="3" y="13" width="3" height="1" fill="#f5a623" />
        <rect x="10" y="13" width="3" height="1" fill="#f5a623" />
        <rect x="4" y="5" width="8" height="6" fill="#ffffff" />
        <rect x="4" y="3" width="2" height="2" fill="#ffffff" />
        <rect x="10" y="3" width="2" height="2" fill="#ffffff" />
        <rect x="5" y="4" width="1" height="1" fill="#1b1b1b" />
        <rect x="11" y="4" width="1" height="1" fill="#1b1b1b" />
        <rect x="7" y="6" width="2" height="1" fill="#f5a623" />
        <rect x="7" y="9" width="2" height="1" fill="#f5a623" />
      </svg>
    </span>
  );
}

function Y2kLevelIcons() {
  return (
    <span className="y2k-level-icons" aria-hidden="true">
      <svg width="11" height="11" viewBox="0 0 12 12" role="presentation">
        <circle cx="6" cy="6" r="2.6" fill="#f5b301" stroke="#b97c00" />
        <g stroke="#f5b301" strokeWidth="1" strokeLinecap="round">
          <path d="M6 0.6v1.6M6 9.8v1.6M0.6 6h1.6M9.8 6h1.6" />
          <path d="M2.3 2.3l1.1 1.1M8.6 8.6l1.1 1.1M9.7 2.3L8.6 3.4M3.4 8.6l-1.1 1.1" />
        </g>
      </svg>
      <svg width="10" height="11" viewBox="0 0 12 12" role="presentation">
        <path
          d="M7.6 0.9A5.2 5.2 0 1 0 11.1 7.6 4.2 4.2 0 0 1 7.6 0.9Z"
          fill="#c9d6e6"
          stroke="#7c8ea6"
        />
      </svg>
      <svg width="10" height="10" viewBox="0 0 12 12" role="presentation">
        <path
          d="M6 0.8l1.5 3.2 3.5 0.4-2.6 2.3 0.7 3.4L6 8.4l-3.1 1.7 0.7-3.4L1 4.4l3.5-0.4L6 0.8Z"
          fill="#ffd43b"
          stroke="#c99a00"
        />
      </svg>
    </span>
  );
}

/**
 * QQ-style buddy card pinned above the account footer while a Y2K skin is
 * active. Purely decorative: the real account row stays untouched below it.
 */
export function Y2kProfileCard() {
  const theme = useActiveY2kTheme();
  const anyAgentWorking = useKartonState((s) =>
    Object.values(s.agents.instances).some(
      (instance) => instance.state.isWorking,
    ),
  );

  if (!theme) return null;

  // Farm and pet skins use their own working/idle vocabulary, mirroring the
  // "会话在种菜 / 企鹅在打工" behaviour of the original pack.
  const statusLabel =
    theme.id === 'qqfarm'
      ? anyAgentWorking
        ? '生长中'
        : '已收获'
      : theme.id === 'qqpet'
        ? anyAgentWorking
          ? '打工中'
          : '吃饱了'
        : anyAgentWorking
          ? '忙碌中'
          : '在线';

  return (
    <div
      className="y2k-profile-card"
      aria-hidden="true"
      title={`${theme.name} — Y2K Agent Themes`}
    >
      <Y2kPenguinAvatar />
      <div className="y2k-profile-meta">
        <span className="y2k-nick" title="ゞ葬愛のAgent灬">
          ゞ葬愛の企鵝
        </span>
        <span className="y2k-status-row">
          <span className="y2k-status" data-busy={anyAgentWorking}>
            <span className="y2k-status-dot" />
            <span className="y2k-status-label">{statusLabel}</span>
          </span>
          <span className="y2k-level">
            <Y2kLevelIcons />
            <span className="y2k-level-count">Lv.32</span>
          </span>
        </span>
      </div>
    </div>
  );
}

/**
 * The 火星文 slogan shown above the empty-chat suggestions. Rendered as a
 * miniature QQ window so the tagline reads as part of the skin, not as UI copy.
 */
export function Y2kChatTagline() {
  const theme = useActiveY2kTheme();
  if (!theme) return null;

  return (
    <div className="y2k-tagline-window mb-4 w-full max-w-md" aria-hidden="true">
      <div className="y2k-tagline-titlebar">
        <span>{theme.name}</span>
        <span className="y2k-tagline-titlebar-dots">
          <span />
          <span />
          <span />
        </span>
      </div>
      <div className="y2k-tagline-body">
        {theme.tagline}
        <span className="y2k-tagline-caret">▍</span>
      </div>
    </div>
  );
}
