import "./globals.css";
import Providers from "./providers";

export const metadata = {
  title: "Mi lista de la compra",
  description: "Aplicación para gestionar tu lista de la compra",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
