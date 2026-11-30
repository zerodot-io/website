# Runs and insights

Use **Runs** to see each run and find errors. Use **Insights** to see how workflows do over time.

## Runs list

Open **Runs** in the sidebar. The list shows the workflow, status, trigger, start time, and duration of each run.

Use the filters to find runs:

- **Workflow**
- **Status**: queued, running, waiting, succeeded, failed, or cancelled.
- **Trigger**: webhook, cron, poll, listen, or manual.
- **Mode**: production or test.

In the editor, **More** then **Runs** shows the runs of one workflow. Click **All runs, with filters** for the full list.

## Run page

Click a run to open it. The page shows the workflow graph with the status of each node. The header shows the status, start time, duration, and trigger.

Double-click a node to see its input, output, and **Logs** for this run. Console output from a `Code` node shows in **Logs**. A node that ran again shows its last attempt.

Click **Edit workflow** to open the workflow in the editor.

## Retry a run

A failed run shows **Retry from failed node**. Click it to run again from the node that failed.

To retry by itself, use these settings:

- **Auto retries** and **Wait between retries (seconds)** in **Workflow settings**.
- **Retry on fail**, **Max tries**, and **Wait between tries (ms)** in a node.

See [Workflow editor](./workflow-editor.md).

## Insights

Open **Insights** in the sidebar. It shows production runs. Switch on **Test runs** to include test runs.

Filters:

- A range: 24h, 7d, 30d, or 90d.
- A workflow, or **All workflows**.
- A **Trigger type**.

The tiles show these values, with the change from the range before:

- **Production runs**
- **Failed runs**
- **Failure rate**
- **Average duration**
- **p95 duration**
- **Time saved**

Click a tile to show it in the chart. Dashed lines in the chart mark a publish.

The page also has a table of workflows and a table of nodes. Under **Problems**, it lists **Top failing nodes**, **Slowest nodes**, and **Top errors**. Click an error to open the last run that had it.

p95 is an estimate. It starts with `~`.

To set **Time saved**, open Insights for one workflow. Enter the minutes in **Minutes saved for each succeeded run**.

## Retention

A daily job in the worker deletes old data.

| Data                       | Kept for | Setting                                                                   |
| -------------------------- | -------- | ------------------------------------------------------------------------- |
| Test runs                  | 7 days   | `ZERODOT_TEST_RUN_RETENTION_DAYS`                                         |
| Production runs (finished) | 30 days  | `ZERODOT_RUN_RETENTION_DAYS`, or **Keep production runs (days)** per project |
| Insight rollups            | 365 days | `ZERODOT_STATS_RETENTION_DAYS`                                            |

A run that has not finished stays. Insights stay when their runs are deleted. For the project setting, see [Settings](./settings.md). For more detail, see [Operations](./operations.md).
