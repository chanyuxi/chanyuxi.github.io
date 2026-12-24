const fonts = {
  body: { family: 'Qyn Flavor Grotesk CHS', id: 776 },
  lyrics: { family: 'MaoKenWangYanBoSong-R', id: 2191 },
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
