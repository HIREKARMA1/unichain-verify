#!/bin/sh
set -e

nginx_dir=${nginx_dir:-/usr/share/nginx}
workingDir="$nginx_dir/html"
out="$workingDir/env.config.js"

# Only overwrite the default env.config.js (built into the image) if a .env exists.
if [ -f "$workingDir/.env" ]; then
    echo "generating env-config file -> $out"
    echo "window._env_ = {" > "$out"

    # Read file line by line, skip empty and comments
    while IFS='=' read -r key val || [ -n "$key" ]; do
        case "$key" in
            ''|\#*) continue ;;
        esac
        # trim spaces
        key=$(echo "$key" | sed 's/^ *//;s/ *$//')
        val=$(echo "$val" | sed 's/^ *//;s/ *$//')
        # prefer environment variable if set
        envval=$(printenv "$key" 2>/dev/null || true)
        if [ -n "$envval" ]; then
            val="$envval"
        fi
        # escape backslashes and double quotes
        val=$(printf '%s' "$val" | sed 's/\\/\\\\/g; s/"/\\"/g')
        printf '%s: "%s",\n' "$key" "$val" >> "$out"
    done < "$workingDir/.env"

    echo "}" >> "$out"
    echo "env-config generation completed"
else
    echo "no .env found in $workingDir — keeping built-in env.config.js"
fi

exec "$@"
