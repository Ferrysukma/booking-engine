export {}

declare global {
  interface Window {
    MidtransNew3ds: {
      getCardToken: (
        cardData: {
          card_number: string | number
          card_exp_month: string | number
          card_exp_year: string | number
          card_cvv: string | number
          bank_one_time_token?: string
        },
        options: {
          onSuccess: (response: {
            status_code: string
            status_message: string
            token_id: string
            hash?: string
          }) => void

          onFailure: (response: {
            status_code: string
            status_message: string
            validation_messages?: string[]
          }) => void
        }
      ) => void

      authenticate: (
        redirectUrl: string,
        options: {
          performAuthentication: (url: string) => void
          onSuccess: (response: any) => void
          onFailure: (response: any) => void
          onPending: (response: any) => void
        }
      ) => void

      redirect: (
        redirectUrl: string,
        options: {
          callbackUrl: string
        }
      ) => void
    }
  }
}