import "./admin.css";

export const metadata = { title: "IdeaPad Admin" };
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body style={{margin:0,fontFamily:'Manrope,system-ui,sans-serif',background:'#f6f6f3',color:'#111'}}>{children}</body>
    </html>
  );
}
