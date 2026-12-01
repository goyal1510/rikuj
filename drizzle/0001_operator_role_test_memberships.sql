-- Operator may explicitly assume test roles; it must not inherit their powers.
GRANT rikuj_runtime, rikuj_job, rikuj_bootstrap TO postgres WITH INHERIT FALSE, SET TRUE;
