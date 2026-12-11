
function Footer() {
  return (
   <footer className="mt-auto border-t border-indigo-500/30 bg-amber-500 from-slate-900 via-indigo-950 to-slate-900 text-white">
      <div className="mx-auto max-w-5xl px-6 py-5 text-center text-sm text-indigo-100">
        © {new Date().getFullYear()} <span className="font-semibold text-white">Taskmate</span>. All
        rights reserved.
      </div>
    </footer>
    )
}

export default Footer;
