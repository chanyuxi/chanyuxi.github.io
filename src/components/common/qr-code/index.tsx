import { QRCodeSVG } from 'qrcode.react'

interface QrCodeProps {
  value: string
}

export default function QrCode({ value }: QrCodeProps) {
  return (
    <QRCodeSVG
      className="block [&>path:first-child]:fill-white [&>path:last-child]:fill-black"
      size={144}
      value={value}
    />
  )
}
