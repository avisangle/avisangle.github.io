Amazon released an open-weight coding model called Ergo this month, and AWS published a guide for running it inside Claude Code. The guide asks you to install a proxy called LiteLLM without choosing a version. In March, two LiteLLM releases carried malware that stole credentials, and this proxy holds your AWS key. That was enough to make me read everything before writing about it.

The surprise was the cost. The proxy drops the markers Claude Code uses for caching, so the same example session comes to 31 cents if Bedrock caches everything and $2.25 if it caches nothing. Opus 5.6 sits between the two at $1.70.

I haven't run Ergo myself, and the post says so. If you're deciding whether it deserves an afternoon, start with the break-even numbers. If you already run LiteLLM for anything, read the part about pinning.
