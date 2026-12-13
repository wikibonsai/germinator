# the germinator

[![A WikiBonsai Project](https://img.shields.io/badge/%F0%9F%8E%8B-A%20WikiBonsai%20Project-brightgreen)](https://github.com/wikibonsai/wikibonsai)
[![underhood: fully loaded](https://underhood-badge.netlify.app/badges/fully-loaded.svg)](https://underhood-badge.netlify.app)

<p align="center">
  <img src="./static/img/logo/germinator.svg" width="150" height="150"/>
</p>

> Come with me if you want to [grow](https://germ.wikibonsai.io).

🌱\
🤖 Germinate semantic seedlings for your [🎋 WikiBonsai](https://github.com/wikibonsai/wikibonsai) knowledge layer.

## Use

Open [germ.wikibonsai.io](https://germ.wikibonsai.io), pick a ready-made entry, or type a concept and an LLM grows its entry: the lineage down from the root of knowledge, the concept's attributes, and the tree of concepts below it. Growing a new concept needs an API key for the provider picked in the options; the key is kept in your browser and sent through the site's server to that provider with each concept. Copy the result as markdown into your own garden.

<p align="center">
  <img src="./static/img/demo/demo-graph.png"/>
</p>

## System

```mermaid
%% wb:diagram system
%% wb:unbound providers
%% wb:unbound storage
%% wb:unbound user
%% wb:pkg markgraphs = markgraphs
%% wb:role purple = owns state
%% wb:role blue   = stateless compute
flowchart TB
    providers["<b>LLM providers</b><br/>Anthropic, OpenAI, Google and the rest: each grows an entry from the prompt"]
    storage[("<b>browser storage</b><br/>the picked provider and models, the API keys, the markdown options, the theme, the result format<hr/><i>localStorage</i>")]
    markgraphs["<b>markgraphs</b><br/>reads outlines and attributes, draws the tree and the web"]

    subgraph compute[" "]
        prompt["<b>prompt</b><br/>the system prompt and the markdown format asked for<br/>owns: the prompt text<hr/><i>src/lib/util/prompt.ts</i>"]
        table["<b>providers</b><br/>each provider's api, models and key page<br/>owns: the provider table<hr/><i>src/lib/llm/providers.ts</i>"]
        ready["<b>ready</b><br/>ready-made entries, to look at without a key<br/>owns: the ready entries<hr/><i>src/lib/data/ready.ts</i>"]
        llm["<b>llm</b><br/>the /llm endpoint: takes the user's key or the server's, sends one request, reads the answer; a failure is a message for the user<br/>owns: nothing<hr/><i>src/routes/llm/+server.ts, src/lib/llm/ai.ts, src/lib/llm/request.ts</i>"]
        entry["<b>entry</b><br/>reads the answer: the lineage, the atom's attributes, and the wikirefs in the case option<br/>owns: nothing<hr/><i>src/lib/entry/</i>"]
        prompt -.->|"options in, prompt out"| llm
        table -.->|"api, url, models"| llm
    end

    store["<b>store</b><br/>the picked options and keys, the concept, the grown result<br/>owns: the page state<hr/><i>src/lib/util/store.ts</i>"]
    page["<b>page</b><br/>the prompt, the ready tabs, the lineage, atom and tree panels, the options<br/>owns: the entries grown this visit<hr/><i>src/routes/+page.svelte, src/routes/+page.server.ts, src/lib/components/</i>"]
    user["<b>user</b><br/>types a concept, picks the options, copies the markdown"]

    providers -.->|"prompt in, markdown out"| llm
    markgraphs -.->|"markdown in, entry out"| entry
    table -.->|"providers and models"| store
    entry -.->|"a saved case in, the case out"| store
    storage -.->|"options and keys, saved and read"| store

    llm -.->|"concept and options in, markdown out"| page
    ready -.->|"ready-made entries"| page
    table -.->|"providers and models"| page
    entry -.->|"markdown in, lineage, atom and recased markdown out"| page
    markgraphs -.->|"outline and entry in, drawn maps out"| page
    store -.->|"options, keys, the result"| page
    storage -.->|"theme, result format, markdown options, saved and read"| page

    page -.->|"a concept in, its entry out"| user

    style compute stroke:#5a8fd6,stroke-width:2px,fill:none
    style store stroke:#9b7fc7,stroke-width:2px,fill:none
    style page stroke:#9b7fc7,stroke-width:2px,fill:none
    style providers stroke-dasharray:6 4,fill:none
    style storage stroke-dasharray:6 4,fill:none
    style markgraphs stroke-dasharray:6 4,fill:none
    style user stroke-dasharray:6 4,fill:none
```
