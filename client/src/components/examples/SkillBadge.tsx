import SkillBadge from "../SkillBadge";

export default function SkillBadgeExample() {
  return (
    <div className="flex gap-2 flex-wrap">
      <SkillBadge skill="React" />
      <SkillBadge skill="Python" />
      <SkillBadge skill="Machine Learning" />
    </div>
  );
}
