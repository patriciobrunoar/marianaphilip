import "./globals.css";
import localFont from "next/font/local";

const inter = localFont({
  src: "../assets/fonts/inter-latin.woff2",
  display: "swap",
});
const cinzel = localFont({
  src: "../assets/fonts/cinzel-latin.woff2",
  weight: "400 700",
  variable: "--font-cinzel",
  display: "swap",
});
const poppins = localFont({
  src: [
    {
      path: "../assets/fonts/poppins-latin-200.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../assets/fonts/poppins-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/poppins-latin-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../assets/fonts/poppins-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-poppins",
  display: "swap",
});
const tangerine = localFont({
  src: [
    {
      path: "../assets/fonts/tangerine-latin-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../assets/fonts/tangerine-latin-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-tangerine",
  display: "swap",
});

export const metadata = {
  title: "Mariana Philip - Event Planner",
  description:
    "Marian Philip es tu event planner por excelencia. Casamientos, bodas de destino, eventos corporativos, eventos para niños, cumpleaños y más.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body
        className={`${inter.className} ${cinzel.variable} ${tangerine.variable} ${poppins.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
