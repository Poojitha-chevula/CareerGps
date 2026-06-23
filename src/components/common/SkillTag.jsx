export default function SkillTag({ skill, variant = 'default' }) {
  return <span className={`skill-tag skill-tag--${variant}`}>{skill}</span>;
}
