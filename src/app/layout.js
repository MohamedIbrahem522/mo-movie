import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Providers from './Providers';
import SearchBox from '@/components/SearchBox';

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Mo Movie",
  description: "Movie discovery app: trending and top-rated films, search and detail pages, powered by the TMDB API.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
      
        <Providers>
        <Header />
        <SearchBox />
        {children}
        </Providers>

        </body>
    </html>
  );
}
