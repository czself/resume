import { useRef } from "react";
import { roboticsTraining } from "../data/achievements";

export function TrainingCertificate({ compact = false }: { compact?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const certificate = roboticsTraining.images[0];
  return <>
    <button type="button" className={compact ? "certificate-text-button" : "campus-certificate"} aria-label="查看具身智能机器人研修结业证书" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
      {compact ? <>查看研修证书 <span aria-hidden="true">↗</span></> : <><span className="certificate-image"><img src={certificate.src} alt={certificate.alt} loading="lazy" className="credential-completion" /></span><span className="certificate-caption"><span>{roboticsTraining.title}<small>结业证书 · 点击放大查看</small></span><span aria-hidden="true">↗</span></span></>}
    </button>
    <dialog className="certificate-dialog" ref={dialog} aria-labelledby="certificate-dialog-title" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="certificate-dialog-heading"><h2 id="certificate-dialog-title">机器人研修结业证书</h2><button type="button" onClick={() => dialog.current?.close()} aria-label="关闭证书预览">关闭 ×</button></div>
      <img src={certificate.src} alt={certificate.alt} className="credential-completion" />
      <p>{roboticsTraining.organizer} · 32 学时 · 2026.10.26—29</p>
    </dialog>
  </>;
}
