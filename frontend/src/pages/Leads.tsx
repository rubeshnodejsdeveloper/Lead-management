import { useEffect, useState } from "react";
import { FaEdit, FaTrashAlt } from "react-icons/fa";
import {
  Button,
  Form,
  Badge,
  Spinner,
} from "react-bootstrap";
import DataTable from "react-data-table-component";
import PageWrapper from "../components/layout/PageWrapper";
import LeadModal from "../components/leads/LeadModal";
import api from "../api/axios";
import { toast } from "react-toastify";
import { leadSchema } from "../validations/leadValidation";

interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  source: string;
  status: string;
}

function Leads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState("");

  const [show, setShow] = useState(false);

  const [loading, setLoading] =
    useState(false);

  const [editId, setEditId] =
    useState("");

  const [formData, setFormData] =
    useState({
      name: "",
      company: "",
      email: "",
      phone: "",
      source: "",
      status: "New",
    });

  const loadLeads = async () => {
    try {
      setLoading(true);

      const response =
        await api.get(
          `/leads?search=${search}`
        );

      setLeads(
        response.data.data || []
      );
    } catch {
      toast.error(
        "Failed to load leads"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, [search]);

  const openCreate = () => {
    setEditId("");

    setFormData({
      name: "",
      company: "",
      email: "",
      phone: "",
      source: "",
      status: "New",
    });

    setShow(true);
  };

  const openEdit = (row: Lead) => {
    setEditId(row.id);

    setFormData({
      name: row.name,
      company: row.company,
      email: row.email,
      phone: row.phone,
      source: row.source,
      status: row.status,
    });

    setShow(true);
  };

  const saveLead = async () => {
    const { error } =
      leadSchema.validate(
        formData,
        {
          abortEarly: false,
        }
      );

    if (error) {
      error.details.forEach(
        (err) => {
          toast.error(
            err.message
          );
        }
      );

      return;
    }

    try {
      if (editId) {
        await api.put(
          `/leads/${editId}`,
          formData
        );

        toast.success(
          "Lead Updated Successfully"
        );
      } else {
        await api.post(
          "/leads",
          formData
        );

        toast.success(
          "Lead Created Successfully"
        );
      }

      setShow(false);

      loadLeads();
    } catch (error: any) {
      toast.error(
        error?.response?.data
          ?.message ||
          "Operation Failed"
      );
    }
  };

  const deleteLead = async (
    id: string
  ) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this lead?"
      );

    if (!confirmDelete) return;

    try {
      await api.delete(
        `/leads/${id}`
      );

      toast.success(
        "Lead Deleted Successfully"
      );

      loadLeads();
    } catch {
      toast.error(
        "Delete Failed"
      );
    }
  };

  const getStatusBadge = (
    status: string
  ) => {
    switch (status) {
      case "New":
        return (
          <Badge bg="warning">
            New
          </Badge>
        );

      case "Contacted":
        return (
          <Badge bg="primary">
            Contacted
          </Badge>
        );

      case "Qualified":
        return (
          <Badge bg="info">
            Qualified
          </Badge>
        );

      case "Won":
        return (
          <Badge bg="success">
            Won
          </Badge>
        );

      case "Lost":
        return (
          <Badge bg="danger">
            Lost
          </Badge>
        );

      default:
        return (
          <Badge bg="secondary">
            {status}
          </Badge>
        );
    }
  };

  const columns: any = [
    {
      name: "Name",
      selector: (row: Lead) =>
        row.name,
      sortable: true,
    },

    {
      name: "Company",
      selector: (row: Lead) =>
        row.company,
      sortable: true,
    },

    {
      name: "Email",
      selector: (row: Lead) =>
        row.email,
    },

    {
      name: "Phone",
      selector: (row: Lead) =>
        row.phone,
    },

    {
      name: "Status",

      cell: (row: Lead) =>
        getStatusBadge(
          row.status
        ),
    },

    {
      name: "Actions",

      cell: (row: Lead) => (
<div className="action-buttons">
  <button
    className="action-btn edit-btn"
    onClick={() =>
      openEdit(row)
    }
    title="Edit Lead"
  >
    <FaEdit />
  </button>

  <button
    className="action-btn delete-btn"
    onClick={() =>
      deleteLead(row.id)
    }
    title="Delete Lead"
  >
    <FaTrashAlt />
  </button>
</div>
      ),
    },
  ];

  return (
    <PageWrapper>
      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>
          Lead Management
        </h2>

<Button
 className="primary-btn"
 onClick={openCreate}
>
 + Add Lead
</Button>

      </div>

      <Form.Control
        placeholder="Search by Name, Company, Email..."
        className="mb-4"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      <div className="data-table-wrapper">

        {loading ? (
          <div className="text-center py-5">
            <Spinner />
          </div>
        ) : (
          <DataTable
            columns={columns}
            data={leads}
            pagination
            striped
            highlightOnHover
            responsive
            persistTableHead
          />
        )}

      </div>

      <LeadModal
        show={show}
        handleClose={() =>
          setShow(false)
        }
        formData={formData}
        setFormData={setFormData}
        handleSubmit={saveLead}
      />
    </PageWrapper>
  );
}

export default Leads;