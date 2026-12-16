export default function AuthModal() {
  return (
    <>
{/* MODAL 4: Sign In Modal */}
<div id="authModal" className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm hidden flex items-center justify-center p-4">
    <div className="bg-brand-ivory dark:bg-brand-darkSurface rounded-3xl max-w-md w-full p-6 sm:p-8 relative border border-brand-rosewood/20 dark:border-brand-darkBorder shadow-2xl text-center" style={{ maxHeight: "92vh", overflowY: "auto" }}>
        <button onClick={(e) => { window.closeModal?.('authModal') }} className="absolute top-5 right-5 text-gray-400 hover:text-brand-rosewood">
            <span className="material-symbols-outlined text-2xl">close</span>
        </button>
        
        <div className="w-12 h-12 rounded-full bg-brand-rosewood/10 text-brand-rosewood mx-auto flex items-center justify-center mb-3">
            <span className="material-symbols-outlined text-3xl">account_circle</span>
        </div>

        <h3 className="font-display text-2xl font-bold text-brand-rosewood dark:text-white mb-1">Campus Sign In</h3>
        <p className="text-xs text-gray-500 mb-5" id="nxaSub">Sign in with your USN. Your details come from college records.</p>
        <div className="nxa" id="nxa">
            <div className="nxa-seg" role="group" aria-label="Sign in as">
                <button type="button" data-r="student" onClick={(e) => { window.nxaRole?.('student') }}>User</button>
                <button type="button" data-r="librarian" onClick={(e) => { window.nxaRole?.('librarian') }}>Librarian</button>
                <button type="button" data-r="admin" onClick={(e) => { window.nxaRole?.('admin') }}>Admin</button>
            </div>
            <div id="nxaBanner" className="nxa-banner" role="status" aria-live="polite" hidden></div>
            <div id="nxaRp" className="nxa-chip" hidden><span id="nxlRpEm"></span><button type="button" className="nxa-link" onClick={(e) => { window.nxlBack?.() }}>Change</button></div>
            <div id="nxaUser">
                <div id="nxaVCh" className="nxa-form" hidden>
                    <button type="button" className="nxa-soc" onClick={(e) => { window.nxlSocial?.('google') }}><svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" /><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" /><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 010-9.4l-7.9-6.1a24 24 0 000 21.6l7.9-6.1z" /><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" /></svg>Continue with Google</button>
                    <div className="nxa-or"><span>OR</span></div>
                    <form id="nxlEmF" className="nxa-form" noValidate onSubmit={(e) => { window.nxlEmail?.(e) }}>
                        <div className="nxa-f"><label htmlFor="nxlEm" className="nxa-l" style={{ position: "absolute", left: "-9999px" }}>Email address</label><input id="nxlEm" className="nxa-in pl" type="email" autoComplete="email" autoCapitalize="off" spellCheck="false" maxLength={120} placeholder="Email address" /><p className="nxa-err" id="nxlEmE" hidden></p></div>
                        <button className="nxa-go" id="nxlEmGo">Continue / Login</button>
                    </form>
                    <div className="nxa-or"><span>New to BookNexus?</span></div>
                    <button type="button" className="nxa-soc" id="nxlRegisterBtn" onClick={(e) => { window.openDirectRegistration?.() }} style={{ justifyContent: "center", fontWeight: "700" }}>
                        <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>person_add</span>Register New Account
                    </button>
                    <p className="nxa-sw"><button type="button" className="nxa-link" onClick={(e) => { window.openUsnLoginView?.() }}>Sign in with USN &amp; Password</button></p>
                </div>
                <form id="nxaVPh" className="nxa-form" noValidate hidden onSubmit={(e) => { window.nxlPhGo?.(e) }}>
                    <div className="nxa-f" id="nxlPhS1"><label htmlFor="nxlPh" className="nxa-l">Mobile number</label><input id="nxlPh" className="nxa-in pl" type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="+91 98765 43210" /><p className="nxa-hint">With country code. We’ll text you a 6-digit code.</p><p className="nxa-err" id="nxlPhE" hidden></p></div>
                    <div className="nxa-f" id="nxlPhS2" hidden><label htmlFor="nxlCode" className="nxa-l">6-digit code</label><input id="nxlCode" className="nxa-in pl" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="Enter the code" /><p className="nxa-err" id="nxlCodeE" hidden></p></div>
                    <div id="nxlRecaptcha"></div>
                    <button className="nxa-go" id="nxlPhBtn">Send code</button>
                    <p className="nxa-sw"><button type="button" className="nxa-link" onClick={(e) => { window.nxlBack?.() }}>Back</button></p>
                </form>
                <form id="nxaVPw" className="nxa-form" noValidate hidden onSubmit={(e) => { window.nxlPwGo?.(e) }}>
                    <div className="nxa-chip" style={{ alignItems: "flex-start" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0", flex: "1" }}>
                            <div style={{ display: "flex", alignItems: "baseline", gap: "6px", wordBreak: "break-all" }}>
                                <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.05em", textTransform: "uppercase", color: "var(--cx-mute,#8E7B73)", flexShrink: "0" }}>Email:</span>
                                <span id="nxlPwEm" style={{ fontWeight: "700", fontSize: "13px", color: "var(--cx-ink,#2A1E17)" }}></span>
                            </div>
                            <div id="nxlPwUsnRow" style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                                <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.05em", textTransform: "uppercase", color: "var(--cx-mute,#8E7B73)", flexShrink: "0" }}>USN:</span>
                                <span id="nxlPwUsn" style={{ fontWeight: "800", fontSize: "12.5px", letterSpacing: "0.06em", fontFamily: "monospace", color: "var(--cx-ink,#2A1E17)" }}></span>
                            </div>
                            <div id="nxlPwUsnMissing" style={{ display: "none", fontSize: "11.5px", fontWeight: "600", color: "#c2410c", background: "rgba(234,88,12,0.08)", padding: "4px 8px", borderRadius: "6px", marginTop: "2px" }}>
                                ⚠️ USN not found. Please contact the administrator.
                            </div>
                        </div>
                        <button type="button" className="nxa-link" onClick={(e) => { window.nxlBack?.() }} style={{ marginTop: "1px" }}>Change</button>
                    </div>
                    <div className="nxa-f"><label htmlFor="nxlPw" className="nxa-l">Password</label><div className="nxa-pw"><input id="nxlPw" className="nxa-in pl" type="password" autoComplete="current-password" maxLength={64} placeholder="Your password" /><button type="button" className="nxa-eye" aria-label="Show password" aria-pressed="false" onClick={(e) => { window.nxaEye?.(e.currentTarget) }}><span className="material-symbols-outlined">visibility</span></button></div><p className="nxa-err" id="nxlPwE" hidden></p></div>
                    <div className="nxa-row"><button type="button" className="nxa-link" onClick={(e) => { window.nxaView?.('fp') }}>Forgot password?</button></div>
                    <button className="nxa-go" id="nxlPwBtn">Log in</button>
                </form>
                <form id="nxaVNew" className="nxa-form" noValidate hidden onSubmit={(e) => { window.nxlCreate?.(e) }}>
                    <div className="nxa-chip" id="nxlNwChip"><span id="nxlNwEm"></span><button type="button" className="nxa-link" onClick={(e) => { window.nxlBack?.() }}>Change</button></div>
                    <div className="nxs-prog" aria-hidden="true"><i className="on"></i><i id="nxlP2"></i><span id="nxlStepLbl">Step 1 of 2</span></div>
                    <div id="nxlS1">
                    <p className="nxa-note" id="nxlRegNote"><span className="material-symbols-outlined">verified_user</span><span>No account for this email yet. Enter your <b>name</b> and <b>USN</b> exactly as in college records. Your email, phone, department and other details are filled in automatically.</span></p>
                    <div className="nxa-f" id="nxlRegEmailWrap" hidden><label htmlFor="nxlRegEmail" className="nxa-l">Email address</label><input id="nxlRegEmail" className="nxa-in pl" type="email" autoComplete="email" autoCapitalize="off" spellCheck="false" maxLength={120} placeholder="you@example.com" /><p className="nxa-err" id="nxlRegEmailE" hidden></p></div>
                    <div className="nxa-f"><label htmlFor="nxlName" className="nxa-l">Full name</label><input id="nxlName" className="nxa-in pl" type="text" autoComplete="name" maxLength={60} placeholder="Your full name" /><p className="nxa-hint" id="nxlNameHint">Capitals and spaces don’t matter. Dots do.</p><p className="nxa-err" id="nxlNameE" hidden></p></div>
                    <div className="nxa-f"><label htmlFor="nxlUsn" className="nxa-l" id="nxlUsnLbl">USN</label><input id="nxlUsn" className="nxa-in" type="text" autoComplete="off" autoCapitalize="characters" spellCheck="false" maxLength={20} placeholder="e.g. CS2026-042" /><p className="nxa-err" id="nxlUsnE" hidden></p></div>
                    <div className="nxa-f" id="nxlDobWrap"><label htmlFor="nxlDob" className="nxa-l">Date of birth</label><input id="nxlDob" className="nxa-in pl" type="date" autoComplete="off" /><p className="nxa-hint">Confirms the USN is yours, so nobody else can claim it.</p><p className="nxa-err" id="nxlDobE" hidden></p></div>
                    <div className="nxa-f"><label htmlFor="nxlNp" className="nxa-l">Create password</label><div className="nxa-pw"><input id="nxlNp" className="nxa-in pl" type="password" autoComplete="new-password" maxLength={64} placeholder="Create a password" /><button type="button" className="nxa-eye" aria-label="Show password" aria-pressed="false" onClick={(e) => { window.nxaEye?.(e.currentTarget) }}><span className="material-symbols-outlined">visibility</span></button></div><div id="nxlNpX"></div><p className="nxa-err" id="nxlNpE" hidden></p></div>
                    <div className="nxa-f"><label htmlFor="nxlNp2" className="nxa-l">Confirm password</label><div className="nxa-pw"><input id="nxlNp2" className="nxa-in pl" type="password" autoComplete="new-password" maxLength={64} placeholder="Re-enter your password" /><button type="button" className="nxa-eye" aria-label="Show password" aria-pressed="false" onClick={(e) => { window.nxaEye?.(e.currentTarget) }}><span className="material-symbols-outlined">visibility</span></button></div><p className="nxa-err" id="nxlNp2E" hidden></p></div>
                    </div>
                    <div id="nxlS2" className="nxs-s2" hidden>
                        <div className="nxs-grp">
                            <label htmlFor="nxlNick" className="nxa-l">What should we call you?</label>
                            <input id="nxlNick" className="nxa-in pl" type="text" autoComplete="nickname" maxLength={40} placeholder="e.g. Nandi" />
                            <p className="nxa-hint">Required. Your official name and USN are never replaced.</p><p className="nxa-err" id="nxlNickE" hidden></p>
                        </div>
                        <div className="nxs-grp">
                            <div className="nxs-gh"><label htmlFor="nxlBio" className="nxa-l">About me</label><small>Shown in your profile header</small></div>
                            <textarea id="nxlBio" className="nxa-in pl nxs-ta" rows={4} maxLength={300} placeholder="Tell fellow readers a little about you: what you read, what you’re curious about."></textarea>
                            <div className="nxs-ft"><p className="nxa-err" id="nxlBioE" hidden></p><span className="nxs-cnt" id="nxlBioC">0/300</span></div>
                        </div>
                        <div className="nxs-grp">
                            <span className="nxa-l" id="nxlGenL">Books you like</span>
                            <div id="nxlGen" role="group" aria-labelledby="nxlGenL"></div>
                            <p className="nxa-err" id="nxlGenE" hidden></p>
                        </div>
                    </div>
                    <button className="nxa-go" id="nxlNwBtn">Continue</button>
                    <p className="nxa-sw" id="nxlBk" hidden><button type="button" className="nxa-link" onClick={(e) => { window.nxlStep?.(1) }}>Back to details</button></p>
                    <p className="nxa-sw" id="nxlRegToLogin">Already have an account? <button type="button" className="nxa-link" onClick={(e) => { window.nxlBack?.() }}>Log in</button></p>
                </form>
                <form id="nxaVIn" className="nxa-form" noValidate onSubmit={(e) => { window.nxaDoIn?.(e) }}>
                    <div className="nxa-chip"><span id="nxlInEm"></span><button type="button" className="nxa-link" onClick={(e) => { window.nxlBack?.() }}>Change</button></div>
                    <div className="nxa-f"><label htmlFor="siUsn" className="nxa-l">Your USN</label><input id="siUsn" className="nxa-in" type="text" autoComplete="username" autoCapitalize="characters" spellCheck="false" maxLength={14} placeholder="e.g. CS2026-042" /><p className="nxa-err" id="siUsnE" hidden></p></div>
                    <div className="nxa-f"><label htmlFor="siPw" className="nxa-l">Password</label><div className="nxa-pw"><input id="siPw" className="nxa-in pl" type="password" autoComplete="current-password" maxLength={64} placeholder="Your password" /><button type="button" className="nxa-eye" aria-label="Show password" aria-pressed="false" onClick={(e) => { window.nxaEye?.(e.currentTarget) }}><span className="material-symbols-outlined">visibility</span></button></div><p className="nxa-err" id="siPwE" hidden></p></div>
                    <div className="nxa-row"><button type="button" className="nxa-link" onClick={(e) => { window.nxaView?.('fp') }}>Forgot password?</button></div>
                    <button className="nxa-go" id="siGo">Sign in</button>
                </form>
                <form id="nxaVUp" className="nxa-form" noValidate hidden onSubmit={(e) => { window.nxaDoUp?.(e) }}>
                    <div className="nxa-f"><label htmlFor="suName" className="nxa-l">Full name</label><input id="suName" className="nxa-in pl" type="text" autoComplete="name" maxLength={60} placeholder="As in college records" /><p className="nxa-err" id="suNameE" hidden></p></div>
                    <div className="nxa-f"><label htmlFor="suUsn" className="nxa-l">USN</label><input id="suUsn" className="nxa-in" type="text" autoComplete="off" autoCapitalize="characters" spellCheck="false" maxLength={14} placeholder="e.g. CS2026-042" /><p className="nxa-err" id="suUsnE" hidden></p></div>
                    <div className="nxa-f"><label htmlFor="suEmail" className="nxa-l">College email</label><input id="suEmail" className="nxa-in pl" type="email" autoComplete="email" maxLength={80} placeholder="name@univ.edu" /><p className="nxa-hint">Must be exactly the email saved in college records.</p><p className="nxa-err" id="suEmailE" hidden></p></div>
                    <div className="nxa-f"><label htmlFor="suPw" className="nxa-l">Password</label><div className="nxa-pw"><input id="suPw" className="nxa-in pl" type="password" autoComplete="new-password" maxLength={64} placeholder="Create a password" /><button type="button" className="nxa-eye" aria-label="Show password" aria-pressed="false" onClick={(e) => { window.nxaEye?.(e.currentTarget) }}><span className="material-symbols-outlined">visibility</span></button></div><div id="suPwX"></div><p className="nxa-err" id="suPwE" hidden></p></div>
                    <div className="nxa-f"><label htmlFor="suPw2" className="nxa-l">Confirm password</label><div className="nxa-pw"><input id="suPw2" className="nxa-in pl" type="password" autoComplete="new-password" maxLength={64} placeholder="Re-enter your password" /><button type="button" className="nxa-eye" aria-label="Show password" aria-pressed="false" onClick={(e) => { window.nxaEye?.(e.currentTarget) }}><span className="material-symbols-outlined">visibility</span></button></div><p className="nxa-err" id="suPw2E" hidden></p></div>
                    <p className="nxa-note"><span className="material-symbols-outlined">verified_user</span><span><b>USN</b> and <b>email</b> must be exactly as in college records, with no spaces. <b>Name</b> can be in any case or spacing, but dots must match. Not sure what’s on file? Ask the library desk.</span></p>
                    <button className="nxa-go" id="suGo">Create account</button>
                    <p className="nxa-sw">Already have an account? <button type="button" className="nxa-link" onClick={(e) => { window.nxaView?.('in') }}>Sign in</button></p>
                </form>
                <form id="nxaVFp" className="nxa-form" noValidate hidden onSubmit={(e) => { e.preventDefault() }}>
                    {/* Step 1: Email Input */}
                    <div id="fpS1">
                        <div className="nxa-f">
                            <label htmlFor="fpEmail" className="nxa-l">Registered email</label>
                            <input id="fpEmail" className="nxa-in pl" type="email" autoComplete="email" autoCapitalize="off" spellCheck="false" maxLength={120} placeholder="Your registered BookNexus email" />
                            <p className="nxa-hint">We’ll send a secure 6-digit verification code to this email.</p>
                            <p className="nxa-err" id="fpEmailE" hidden></p>
                        </div>
                        <button type="button" className="nxa-go" id="fpSendBtn" onClick={(e) => { window.nxaFpSendOtp?.(e) }}>Send verification code</button>
                    </div>

                    {/* Step 2: 6-Digit OTP Input */}
                    <div id="fpS2" hidden>
                        <div className="nxa-chip">
                            <span id="fpChipEm"></span>
                            <button type="button" className="nxa-link" onClick={(e) => { window.nxaFpChangeEmail?.() }}>Change</button>
                        </div>
                        <div className="nxa-f">
                            <label htmlFor="fpOtp" className="nxa-l">6-digit verification code</label>
                            <input id="fpOtp" className="nxa-in pl" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="000000" style={{ letterSpacing: "0.25em", textAlign: "center", fontWeight: "800", fontSize: "20px", fontFamily: "monospace" }} />
                            <p className="nxa-hint" style={{ textAlign: "center" }}>Valid for 10 minutes. Never share this code.</p>
                            <p className="nxa-err" id="fpOtpE" hidden></p>
                        </div>
                        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", marginBottom: "12px", gap: "6px" }}>
                            <button type="button" className="nxa-link" id="fpResendBtn" onClick={(e) => { window.nxaFpResendOtp?.(e) }}>Resend code</button>
                            <span id="fpCooldown" style={{ display: "none", fontSize: "12px", color: "#888" }}></span>
                        </div>
                        <button type="button" className="nxa-go" id="fpVerifyBtn" onClick={(e) => { window.nxaFpVerifyOtp?.(e) }}>Verify code</button>
                    </div>

                    {/* Step 3: New Password & Confirm Password (Reset Password Screen) */}
                    <div id="fpS3" hidden>
                        <div className="nxa-chip" style={{ alignItems: "flex-start" }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: "5px", minWidth: "0", flex: "1" }}>
                                <div style={{ display: "flex", alignItems: "baseline", gap: "6px", wordBreak: "break-all" }}>
                                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.05em", textTransform: "uppercase", color: "var(--cx-mute,#8E7B73)", flexShrink: "0" }}>Email:</span>
                                    <span id="fpResetEm" style={{ fontWeight: "700", fontSize: "13px", color: "var(--cx-ink,#2A1E17)" }}></span>
                                </div>
                                <div id="fpResetUsnRow" style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                                    <span style={{ fontSize: "11px", fontWeight: "700", letterSpacing: "0.05em", textTransform: "uppercase", color: "var(--cx-mute,#8E7B73)", flexShrink: "0" }}>USN:</span>
                                    <span id="fpResetUsn" style={{ fontWeight: "800", fontSize: "12.5px", letterSpacing: "0.06em", fontFamily: "monospace", color: "var(--cx-ink,#2A1E17)" }}></span>
                                </div>
                            </div>
                        </div>
                        <div className="nxa-f">
                            <label htmlFor="fpPw" className="nxa-l">New password</label>
                            <div className="nxa-pw">
                                <input id="fpPw" className="nxa-in pl" type="password" autoComplete="new-password" maxLength={64} placeholder="Create a new password" />
                                <button type="button" className="nxa-eye" aria-label="Show password" aria-pressed="false" onClick={(e) => { window.nxaEye?.(e.currentTarget) }}><span className="material-symbols-outlined">visibility</span></button>
                            </div>
                            <div id="fpPwX"></div>
                            <p className="nxa-err" id="fpPwE" hidden></p>
                        </div>
                        <div className="nxa-f">
                            <label htmlFor="fpPw2" className="nxa-l">Confirm new password</label>
                            <div className="nxa-pw">
                                <input id="fpPw2" className="nxa-in pl" type="password" autoComplete="new-password" maxLength={64} placeholder="Re-enter the new password" />
                                <button type="button" className="nxa-eye" aria-label="Show password" aria-pressed="false" onClick={(e) => { window.nxaEye?.(e.currentTarget) }}><span className="material-symbols-outlined">visibility</span></button>
                            </div>
                            <p className="nxa-err" id="fpPw2E" hidden></p>
                        </div>
                        <button type="button" className="nxa-go" id="fpResetBtn" onClick={(e) => { window.nxaFpResetPassword?.(e) }}>Reset password</button>
                        <p className="nxa-sw"><button type="button" className="nxa-link" onClick={(e) => { window.nxlBack?.() }}>Back to sign in</button></p>
                    </div>
                </form>
            </div>
            <div id="nxaStaff" hidden>
                <form id="nxaVSt" className="nxa-form" noValidate onSubmit={(e) => { window.nxaDoSt?.(e) }}>
                    <div className="nxa-f" id="stEmailWrap"><label htmlFor="stEmail" className="nxa-l">Staff email</label><input id="stEmail" className="nxa-in pl" type="email" autoComplete="email" autoCapitalize="off" spellCheck="false" maxLength={120} placeholder="e.g. admin@booknexus.com" /><p className="nxa-err" id="stEmailE" hidden></p></div>
                    <div className="nxa-f"><label htmlFor="stId" className="nxa-l">Staff ID</label><input id="stId" className="nxa-in pl" type="text" autoComplete="username" spellCheck="false" maxLength={80} placeholder="e.g. LIB-001" /><p className="nxa-err" id="stIdE" hidden></p></div>
                    <div className="nxa-f"><label htmlFor="stPw" className="nxa-l">Password</label><div className="nxa-pw"><input id="stPw" className="nxa-in pl" type="password" autoComplete="current-password" maxLength={64} placeholder="Your password" /><button type="button" className="nxa-eye" aria-label="Show password" aria-pressed="false" onClick={(e) => { window.nxaEye?.(e.currentTarget) }}><span className="material-symbols-outlined">visibility</span></button></div><p className="nxa-err" id="stPwE" hidden></p></div>
                    <div className="nxa-row"><button type="button" className="nxa-link" onClick={(e) => { window.nxaStFp?.() }}>Forgot password?</button></div>
                    <div id="stFp" className="nxa-banner info" hidden>Ask your college administrator to reset your staff password from Admin Desk → Authority Access.</div>
                    <button className="nxa-go" id="stGo">Sign in</button>
                    <p className="nxa-help" style={{ textAlign: "center", marginTop: "12px" }}>Staff &amp; librarian accounts are managed strictly by Admin. They cannot be created here.</p>
                </form>
                <form id="nxaVSt2" className="nxa-form" noValidate hidden onSubmit={(e) => { window.nxaDoSt2?.(e) }}>
                    <div className="nxa-banner info">You signed in with a temporary password. Set your own password to continue.</div>
                    <div className="nxa-f"><label htmlFor="stNew" className="nxa-l">New password</label><div className="nxa-pw"><input id="stNew" className="nxa-in pl" type="password" autoComplete="new-password" maxLength={64} placeholder="Create a new password" /><button type="button" className="nxa-eye" aria-label="Show password" aria-pressed="false" onClick={(e) => { window.nxaEye?.(e.currentTarget) }}><span className="material-symbols-outlined">visibility</span></button></div><div id="stNewX"></div><p className="nxa-err" id="stNewE" hidden></p></div>
                    <div className="nxa-f"><label htmlFor="stNew2" className="nxa-l">Confirm new password</label><div className="nxa-pw"><input id="stNew2" className="nxa-in pl" type="password" autoComplete="new-password" maxLength={64} placeholder="Re-enter the new password" /><button type="button" className="nxa-eye" aria-label="Show password" aria-pressed="false" onClick={(e) => { window.nxaEye?.(e.currentTarget) }}><span className="material-symbols-outlined">visibility</span></button></div><p className="nxa-err" id="stNew2E" hidden></p></div>
                    <button className="nxa-go" id="stGo2">Set password and continue</button>
                </form>
            </div>
        </div>
    </div>
</div>
    </>
  );
}
