import { useEffect, useMemo, useState } from "react";
import { API_BASE_URL, fetchJson } from "../../lib/api";
import type { ClientDto } from "../../lib/types";

type ClientFormState = {
  name: string;
  phone: string;
  email: string;
  profileType: string;
  stylePreferences: string;
};

const initialClientState: ClientFormState = {
  name: "",
  phone: "",
  email: "",
  profileType: "Final Client",
  stylePreferences: ""
};

export function ClientsWorkspace() {
  const [clients, setClients] = useState<ClientDto[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<string>("");
  const [search, setSearch] = useState("");
  const [createState, setCreateState] = useState<ClientFormState>(initialClientState);
  const [editState, setEditState] = useState<ClientFormState>(initialClientState);
  const [message, setMessage] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    void refreshClients();
  }, []);

  async function refreshClients() {
    try {
      const items = await fetchJson<ClientDto[]>("/clients");
      setClients(items);
      if (items[0]) {
        setSelectedClientId((current) => current || items[0].id);
      }
    } catch {
      setClients([]);
    }
  }

  const filteredClients = useMemo(
    () =>
      clients.filter((client) =>
        `${client.name} ${client.phone} ${client.profileType}`.toLowerCase().includes(search.toLowerCase())
      ),
    [clients, search]
  );

  const selectedClient = filteredClients.find((client) => client.id === selectedClientId)
    ?? clients.find((client) => client.id === selectedClientId)
    ?? filteredClients[0]
    ?? null;

  useEffect(() => {
    if (selectedClient) {
      setEditState({
        name: selectedClient.name,
        phone: selectedClient.phone,
        email: selectedClient.email ?? "",
        profileType: selectedClient.profileType,
        stylePreferences: selectedClient.stylePreferences ?? ""
      });
    }
  }, [selectedClient?.id]);

  async function createClient() {
    await runAction(async () => {
      const created = await post<ClientDto>("/clients", {
        ...createState,
        email: createState.email || null,
        stylePreferences: createState.stylePreferences || null
      });
      setCreateState(initialClientState);
      await refreshClients();
      setSelectedClientId(created.id);
      setMessage("Client created.");
    });
  }

  async function updateClient() {
    if (!selectedClient) {
      return;
    }

    await runAction(async () => {
      await patch<ClientDto>(`/clients/${selectedClient.id}`, {
        ...editState,
        email: editState.email || null,
        stylePreferences: editState.stylePreferences || null
      });
      await refreshClients();
      setMessage("Client updated.");
    });
  }

  async function runAction(action: () => Promise<void>) {
    setIsBusy(true);
    setMessage("");

    try {
      await action();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not update clients.");
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <div className="stack">
      <section className="workspace-grid">
        <article className="panel">
          <p className="eyebrow">Client base</p>
          <h3>Search and register contacts</h3>
          <div className="form-grid single-column">
            <label>
              Search clients
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, phone, or profile" />
            </label>
          </div>
          <div className="table-like">
            {filteredClients.map((client) => (
              <button
                key={client.id}
                type="button"
                className={client.id === selectedClientId ? "card card-button card-selected" : "card card-button"}
                onClick={() => setSelectedClientId(client.id)}
              >
                <strong>{client.name}</strong>
                <span>{client.profileType}</span>
                <small>{client.phone}</small>
              </button>
            ))}
            {!filteredClients.length && (
              <div className="card">
                <strong>No clients found</strong>
                <span>Adjust the search or create a new client.</span>
              </div>
            )}
          </div>
        </article>

        <article className="panel accent-panel">
          <p className="eyebrow">Create client</p>
          <h3>New contact record</h3>
          <div className="form-section">
            <h4>General</h4>
            <div className="form-grid">
              <label>
                Name
                <input value={createState.name} onChange={(event) => setCreateState((current) => ({ ...current, name: event.target.value }))} />
              </label>
              <label>
                Phone
                <input value={createState.phone} onChange={(event) => setCreateState((current) => ({ ...current, phone: event.target.value }))} />
              </label>
              <label>
                Email
                <input value={createState.email} onChange={(event) => setCreateState((current) => ({ ...current, email: event.target.value }))} />
              </label>
              <label>
                Profile type
                <select value={createState.profileType} onChange={(event) => setCreateState((current) => ({ ...current, profileType: event.target.value }))}>
                  <option value="Final Client">Final Client</option>
                  <option value="Architect">Architect</option>
                  <option value="Corporate">Corporate</option>
                  <option value="Partner">Partner</option>
                </select>
              </label>
            </div>
          </div>
          <div className="form-section">
            <h4>Relationship notes</h4>
            <div className="form-grid single-column">
              <label>
                Style preferences
                <textarea
                  value={createState.stylePreferences}
                  onChange={(event) => setCreateState((current) => ({ ...current, stylePreferences: event.target.value }))}
                />
              </label>
            </div>
          </div>
          <button
            type="button"
            className="primary-button"
            disabled={isBusy || !createState.name.trim() || !createState.phone.trim()}
            onClick={createClient}
          >
            Create client
          </button>
        </article>
      </section>

      <section className="workspace-grid">
        <article className="panel">
          <p className="eyebrow">Client detail</p>
          <h3>{selectedClient?.name ?? "No client selected"}</h3>
          {selectedClient ? (
            <div className="stack compact">
              <div className="summary-grid">
                <div>
                  <span>Profile</span>
                  <strong>{selectedClient.profileType}</strong>
                </div>
                <div>
                  <span>Phone</span>
                  <strong>{selectedClient.phone}</strong>
                </div>
                <div>
                  <span>Email</span>
                  <strong>{selectedClient.email ?? "-"}</strong>
                </div>
              </div>
              <div className="info-block">
                <span>Preferences</span>
                <p>{selectedClient.stylePreferences ?? "No preference notes yet."}</p>
              </div>
            </div>
          ) : (
            <div className="card">
              <strong>No client selected</strong>
              <span>Select a client from the list to inspect and edit the record.</span>
            </div>
          )}
        </article>

        <article className="panel">
          <p className="eyebrow">Edit client</p>
          <h3>Maintain relationship data</h3>
          {selectedClient ? (
            <div className="stack compact">
              <div className="form-section">
                <h4>General</h4>
                <div className="form-grid">
                  <label>
                    Name
                    <input value={editState.name} onChange={(event) => setEditState((current) => ({ ...current, name: event.target.value }))} />
                  </label>
                  <label>
                    Phone
                    <input value={editState.phone} onChange={(event) => setEditState((current) => ({ ...current, phone: event.target.value }))} />
                  </label>
                  <label>
                    Email
                    <input value={editState.email} onChange={(event) => setEditState((current) => ({ ...current, email: event.target.value }))} />
                  </label>
                  <label>
                    Profile type
                    <select
                      value={editState.profileType}
                      onChange={(event) => setEditState((current) => ({ ...current, profileType: event.target.value }))}
                    >
                      <option value="Final Client">Final Client</option>
                      <option value="Architect">Architect</option>
                      <option value="Corporate">Corporate</option>
                      <option value="Partner">Partner</option>
                    </select>
                  </label>
                </div>
              </div>
              <div className="form-section">
                <h4>Relationship notes</h4>
                <div className="form-grid single-column">
                  <label>
                    Style preferences
                    <textarea
                      value={editState.stylePreferences}
                      onChange={(event) => setEditState((current) => ({ ...current, stylePreferences: event.target.value }))}
                    />
                  </label>
                </div>
              </div>
              <button
                type="button"
                className="primary-button"
                disabled={isBusy || !editState.name.trim() || !editState.phone.trim()}
                onClick={updateClient}
              >
                Update client
              </button>
            </div>
          ) : (
            <div className="card">
              <strong>Editing is unavailable</strong>
              <span>Create or select a client first.</span>
            </div>
          )}
        </article>
      </section>
      {message && <p className="info-message">{message}</p>}
    </div>
  );
}

async function post<T = void>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return (await response.json()) as T;
}

async function patch<T = void>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return (await response.json()) as T;
}
