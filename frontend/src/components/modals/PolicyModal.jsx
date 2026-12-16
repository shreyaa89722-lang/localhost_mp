export default function PolicyModal() {
  return (
    <>
{/* POLICY / INFO MODAL */}
<div id="policyModal" className="pl-ov hidden" role="dialog" aria-modal="true" aria-labelledby="plTitle" onClick={(e) => { if(e.target===e.currentTarget)closePolicy() }}>
    <div className="pl-box">
        <div className="pl-head">
            <div><span className="pl-eyebrow">Book NEXUS &middot; A Legacy Bound in Books</span><h2 id="plTitle"></h2><span id="plMeta" className="pl-meta"></span></div>
            <button type="button" className="pl-x" onClick={(e) => { window.closePolicy?.() }} aria-label="Close"><span className="material-symbols-outlined">close</span></button>
        </div>
        <div className="pl-tabs" id="plTabs" role="tablist"></div>
        <div className="pl-body" id="plBody" tabIndex={0}></div>
        <div className="pl-foot"><span>Questions about these terms? Write to <a href="mailto:library@univ.edu">library@univ.edu</a></span><button type="button" onClick={(e) => { window.closePolicy?.() }}>Close</button></div>
    </div>
</div>
    </>
  );
}
