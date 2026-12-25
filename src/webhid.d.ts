// Minimal WebHID types: TypeScript's DOM lib doesn't include them.
interface HIDInputReportEvent extends Event {
  readonly reportId: number
  readonly data: DataView
}

interface HIDDevice extends EventTarget {
  readonly opened: boolean
  open(): Promise<void>
  addEventListener(type: 'inputreport', listener: (e: HIDInputReportEvent) => void): void
}

interface Navigator {
  readonly hid: {
    requestDevice(options: { filters: { vendorId: number; productId: number }[] }): Promise<HIDDevice[]>
  }
}
