export const teachings = [
  {
    id: "submission",
    number: "I",
    name: "Искусство\nподчинения",
    note: "То, что пугает других,\nможет принадлежать тебе.",
    category: "КОНТРОЛЬ",
    japanese: "呪霊操術",
    art: "orb",
  },
  {
    id: "veil",
    number: "II",
    name: "По ту сторону\nзавесы",
    note: "Мир не изменится.\nИзменится то, что ты видишь.",
    category: "ВОСПРИЯТИЕ",
    japanese: "帳の向こう",
    art: "veil",
  },
  {
    id: "power",
    number: "III",
    name: "Право\nсильнейшего",
    note: "Не проси разрешения\nна собственную природу.",
    category: "ПРЕВОСХОДСТВО",
    japanese: "選ばれし者",
    art: "flower",
  },
] as const;

export function findTeaching(id?: string) {
  return teachings.find((teaching) => teaching.id === id);
}
