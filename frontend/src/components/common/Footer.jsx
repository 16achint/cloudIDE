export default function Footer() {
    return (
        <footer className="w-full py-6 text-center border-t border-gray-800 bg-black/70 backdrop-blur-lg">
            <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} Codeverse. All rights reserved.
            </p>
            <div className="mt-2 flex justify-center gap-6 text-gray-500 text-sm">
                <a href="https://github.com/16achint" target="_blank" rel="noreferrer" className="hover:text-white">
                    GitHub
                </a>
                <a href="#" className="hover:text-white">Docs</a>
                <a href="#" className="hover:text-white">Privacy</a>
            </div>
        </footer>
    );
}
