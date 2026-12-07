export interface HotelType {
    hotelId: string,
    namaHotel: string,
    alamat: string,
    kota: string,
    kodePos: string,
    noTelp: string,
    email: string,
    websiteHotel: string,
    logo: string,
    gambarUtamaHotel: string,
    status: string,
    urlPlayStore: string,
    urlAppStore: string,
    chatAi: true,
    hotelGroupId: number | null,
    hotelGroupName: string,
    urlPrivacyPolicy: string,
    bookingTheme: {
        headerImage: string,
        textColor: string,
        actionPackageTextColor: string,
        headerFooterColor: string,
        headerFooterTextColor: string,
        buttonBackgroundColor: string
        buttonTextColor: string
    }
  }