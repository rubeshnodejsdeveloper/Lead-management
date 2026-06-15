import {
 Modal,
 Button,
 Form
} from "react-bootstrap";

interface Props {
 show:boolean;
 handleClose:()=>void;
 formData:any;
 setFormData:any;
 handleSubmit:()=>void;
}

function LeadModal({
 show,
 handleClose,
 formData,
 setFormData,
 handleSubmit
}:Props){

 return (

  <Modal
   show={show}
   onHide={handleClose}
  >

   <Modal.Header closeButton>
    <Modal.Title>
      Lead
    </Modal.Title>
   </Modal.Header>

   <Modal.Body>

    <Form.Control
      className="mb-2"
      placeholder="Name"
      value={formData.name}
      onChange={(e)=>
       setFormData({
        ...formData,
        name:e.target.value
       })
      }
    />

    <Form.Control
      className="mb-2"
      placeholder="Company"
      value={formData.company}
      onChange={(e)=>
       setFormData({
        ...formData,
        company:e.target.value
       })
      }
    />

    <Form.Control
      className="mb-2"
      placeholder="Email"
      value={formData.email}
      onChange={(e)=>
       setFormData({
        ...formData,
        email:e.target.value
       })
      }
    />

    <Form.Control
      className="mb-2"
      placeholder="Phone"
      value={formData.phone}
      onChange={(e)=>
       setFormData({
        ...formData,
        phone:e.target.value
       })
      }
    />

    <Form.Control
      className="mb-2"
      placeholder="Source"
      value={formData.source}
      onChange={(e)=>
       setFormData({
        ...formData,
        source:e.target.value
       })
      }
    />

    <Form.Select
      value={formData.status}
      onChange={(e)=>
       setFormData({
        ...formData,
        status:e.target.value
       })
      }
    >
      <option>New</option>
      <option>Contacted</option>
      <option>Qualified</option>
      <option>Won</option>
      <option>Lost</option>
    </Form.Select>

   </Modal.Body>

   <Modal.Footer>

    <Button
     variant="secondary"
     onClick={handleClose}
    >
      Close
    </Button>

    <Button
     onClick={handleSubmit}
     className="gradient-btn"
    >
      Save
    </Button>

   </Modal.Footer>

  </Modal>

 );

}

export default LeadModal;