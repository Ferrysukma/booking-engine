
export interface PaymentInstructionDetail {
  title: string;
  text: string[];
}

export interface PaymentInstruction {
  code: string;
  name: string;
  data: PaymentInstructionDetail[];
}

export const paymentInstructions: PaymentInstruction[] = [
  {
    code: 'bca_va',
    name: 'BCA Virtual Account',
    data: [
      {
        title: 'm-BCA (BCA Mobile)',
        text: [
          'Buka aplikasi <b>BCA Mobile</b> dan pilih menu <b>m-BCA</b>.',
          'Pilih <b>m-Transfer</b> lalu klik <b>BCA Virtual Account</b>.',
          'Masukkan nomor Virtual Account yang tertera pada halaman tagihan.',
          'Periksa detail pembayaran dan pastikan nama serta nominal sudah sesuai.',
          'Masukkan PIN m-BCA Anda untuk menyelesaikan transaksi.'
        ]
      },
      {
        title: 'ATM BCA',
        text: [
          'Masukkan kartu ATM BCA dan PIN Anda.',
          'Pilih menu <b>Transaksi Lainnya > Transfer > Ke Rek BCA Virtual Account</b>.',
          'Masukkan nomor Virtual Account Anda.',
          'Periksa detail tagihan dan pastikan nominal sudah sesuai.',
          'Konfirmasi pembayaran dan simpan struk sebagai bukti transaksi.'
        ]
      }
    ]
  },
  {
    code: 'mandiri_va',
    name: 'Mandiri Virtual Account',
    data: [
      {
        title: "Livin' by Mandiri",
        text: [
          "Buka aplikasi <b>Livin' by Mandiri</b> dan login menggunakan akun Anda.",
          'Pilih menu <b>Bayar</b>.',
          'Pilih menu <b>Virtual Account</b> atau metode pembayaran yang tersedia.',
          'Masukkan nomor Virtual Account yang tertera pada halaman tagihan.',
          'Periksa detail pembayaran dan pastikan nama serta nominal sudah sesuai.',
          "Konfirmasi pembayaran dan masukkan PIN Livin' Anda."
        ]
      },
      {
        title: 'ATM Mandiri',
        text: [
          'Masukkan kartu ATM Mandiri dan PIN Anda.',
          'Pilih menu <b>Bayar/Beli</b>.',
          'Pilih menu <b>Multi Payment</b> atau <b>Virtual Account</b>.',
          'Masukkan nomor Virtual Account Anda.',
          'Periksa detail pembayaran dan konfirmasi transaksi.',
          'Simpan struk sebagai bukti pembayaran.'
        ]
      }
    ]
  },
  {
    code: 'bri_va',
    name: 'BRI Virtual Account (BRIVA)',
    data: [
      {
        title: 'BRImo',
        text: [
          'Buka aplikasi <b>BRImo</b> dan login menggunakan akun Anda.',
          'Pilih menu <b>BRIVA</b>.',
          'Pilih <b>Pembayaran Baru</b>.',
          'Masukkan nomor BRIVA yang tertera pada halaman tagihan.',
          'Periksa detail pembayaran dan pastikan nominal sudah sesuai.',
          'Klik <b>Bayar</b> dan masukkan PIN BRImo Anda.'
        ]
      },
      {
        title: 'ATM BRI',
        text: [
          'Masukkan kartu ATM BRI dan PIN Anda.',
          'Pilih menu <b>Transaksi Lainnya > Pembayaran > Lainnya</b>.',
          'Pilih menu <b>BRIVA</b>.',
          'Masukkan nomor BRIVA Anda.',
          'Periksa detail pembayaran dan pastikan nominal sudah sesuai.',
          'Konfirmasi pembayaran dan simpan struk transaksi.'
        ]
      }
    ]
  },
  {
    code: 'bniva',
    name: 'BNI Virtual Account',
    data: [
      {
        title: 'wondr by BNI / BNI Mobile Banking',
        text: [
          'Buka aplikasi <b>wondr by BNI</b> atau BNI Mobile Banking dan login.',
          'Pilih menu <b>Transfer</b> atau <b>Pembayaran</b> sesuai layanan Virtual Account yang tersedia.',
          'Pilih menu <b>Virtual Account Billing</b>.',
          'Masukkan nomor Virtual Account yang tertera pada halaman tagihan.',
          'Periksa detail pembayaran dan pastikan nama serta nominal sudah sesuai.',
          'Konfirmasi pembayaran menggunakan PIN atau metode autentikasi yang diminta.'
        ]
      },
      {
        title: 'ATM BNI',
        text: [
          'Masukkan kartu ATM BNI dan PIN Anda.',
          'Pilih menu <b>Menu Lainnya > Transfer</b>.',
          'Pilih <b>Virtual Account Billing</b> jika tersedia.',
          'Masukkan nomor Virtual Account Anda.',
          'Periksa detail tagihan dan konfirmasi pembayaran.',
          'Simpan struk sebagai bukti transaksi.'
        ]
      }
    ]
  },
  {
    code: 'bsi_va',
    name: 'BSI Virtual Account',
    data: [
      {
        title: 'BYOND by BSI / BSI Mobile',
        text: [
          'Buka aplikasi <b>BYOND by BSI</b> atau BSI Mobile dan login.',
          'Pilih menu <b>Bayar</b>.',
          'Pilih menu <b>Virtual Account</b> atau layanan pembayaran yang sesuai.',
          'Masukkan nomor Virtual Account yang tertera pada halaman tagihan.',
          'Periksa detail pembayaran dan pastikan nama serta nominal sudah sesuai.',
          'Konfirmasi pembayaran menggunakan PIN atau metode autentikasi yang diminta.'
        ]
      },
      {
        title: 'ATM BSI',
        text: [
          'Masukkan kartu ATM BSI dan PIN Anda.',
          'Pilih menu <b>Pembayaran</b>.',
          'Pilih menu <b>Virtual Account</b> atau menu pembayaran institusi.',
          'Masukkan nomor Virtual Account Anda.',
          'Periksa detail tagihan dan konfirmasi pembayaran.',
          'Simpan struk sebagai bukti transaksi.'
        ]
      }
    ]
  },
  {
    code: 'cimbniaga_va',
    name: 'CIMB Niaga Virtual Account',
    data: [
      {
        title: 'OCTO Mobile',
        text: [
          'Buka aplikasi <b>OCTO Mobile</b> dan login menggunakan akun Anda.',
          'Pilih menu <b>Transfer</b> atau <b>Pembayaran</b>.',
          'Pilih menu <b>Virtual Account</b> jika tersedia.',
          'Masukkan nomor Virtual Account yang tertera pada halaman tagihan.',
          'Periksa detail pembayaran dan pastikan nama serta nominal sudah sesuai.',
          'Konfirmasi pembayaran menggunakan PIN OCTO Mobile Anda.'
        ]
      },
      {
        title: 'ATM CIMB Niaga',
        text: [
          'Masukkan kartu ATM CIMB Niaga dan PIN Anda.',
          'Pilih menu <b>Pembayaran</b>.',
          'Pilih menu <b>Virtual Account</b> jika tersedia.',
          'Masukkan nomor Virtual Account Anda.',
          'Periksa detail pembayaran dan konfirmasi transaksi.',
          'Simpan struk sebagai bukti pembayaran.'
        ]
      }
    ]
  }
];

export default paymentInstructions;
