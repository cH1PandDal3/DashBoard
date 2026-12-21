import './Modal.css';

export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="ui-modal-overlay" onClick={onClose}>
      <div className="ui-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="ui-modal-header">
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button className="ui-modal-close" onClick={onClose}>×</button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};
