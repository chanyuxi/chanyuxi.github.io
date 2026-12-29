const fonts = {
  body: {
    family: 'Qyn Flavor Grotesk CHS',
    id: 776,
  },
  lyrics: {
    family: 'Zhuque Fangsong (technical preview)',
    id: 7,
  },
  poetry: {
    family: 'GuanGe Kai',
    id: 2432,
  },
  title: {
    family: 'KingHwaOldSong',
    id: 309,
  },
}

export default function ZeoSevenFont({ name }: { name: keyof typeof fonts }) {
  const { family, id } = fonts[name]

  return (
    <>
      <link
        href={`https://fontsapi.zeoseven.com/${id}/main/result.css`}
        referrerPolicy="no-referrer"
        rel="stylesheet"
      />
      <style>{`:root { --zeoseven-${name}: "${family}"; }`}</style>
    </>
  )
}
