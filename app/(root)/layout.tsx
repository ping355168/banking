// RootLayout：整個網站最外層
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <main>Sidebar{children}</main>
    );
}
