CREATE TABLE messages(
    id UUID PRIMARY KEY,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    content VARCHAR(500) NOT NULL,
    sent_by UUID REFERENCES users(id)
);