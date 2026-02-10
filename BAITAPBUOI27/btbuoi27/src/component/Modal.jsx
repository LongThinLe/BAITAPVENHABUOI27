const Modal = ({ content }) => {
  if (!content) return null; 

  return (
    <div className="modal fade" id="modelId" tabIndex="-1" role="dialog" aria-labelledby="modelTitleId" aria-hidden="true">
      <div className="modal-dialog modal-lg" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{content.name}</h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body">
            <div className="row">
              <div className="col-4">
                <img src={content.image} className="img-fluid" alt="" />
              </div>
              <div className="col-8">
                <p><strong>Price:</strong> {content.price}$</p>
                <p><strong>Description:</strong> {content.description}</p>
                <p><strong>Quantity:</strong> {content.quantity}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;