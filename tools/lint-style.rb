#!/usr/bin/env ruby
# frozen_string_literal: true
#
# Site-wide style lint. Rules live in _data/style.yml (single source).
#
#   ruby tools/lint-style.rb          # lint every tracked text file in the repo
#   ruby tools/lint-style.rb _site    # lint the built site (HTML, XML, feeds)
#
# Exits 1 and prints file:line for every match, so CI fails on a violation.
require "yaml"

ROOT  = File.expand_path("..", __dir__)
RULES = YAML.safe_load(File.read(File.join(ROOT, "_data", "style.yml"), encoding: "UTF-8"))["banned"].map do |r|
  [Regexp.new(r["pattern"], Regexp::IGNORECASE), r["use"], r["why"]]
end

TEXT    = /\.(md|markdown|html|yml|yaml|rb|js|mjs|css|json|xml|txt|svg)\z/i
SKIP    = %r{\A(vendor/|(?:tools/)?node_modules/|\.impeccable/audit/|_site/|\.jekyll-cache/)}
EXEMPT  = ["_data/style.yml"].freeze # the rule's own definition

files =
  if ARGV.empty?
    Dir.chdir(ROOT) { `git ls-files -z`.split("\0") }
       .reject { |f| f.match?(SKIP) || EXEMPT.include?(f) || !f.match?(TEXT) }
       .map { |f| File.join(ROOT, f) }
  else
    ARGV.flat_map { |d| Dir.glob(File.join(File.expand_path(d), "**", "*")) }
        .select { |f| File.file?(f) && f.match?(TEXT) }
  end

hits = 0
files.each do |path|
  File.foreach(path, encoding: "UTF-8").with_index(1) do |line, n|
    RULES.each do |re, use, why|
      line.scan(re) do
        hits += 1
        rel = path.delete_prefix("#{ROOT}/")
        puts "#{rel}:#{n}: \"#{Regexp.last_match(0)}\" -> use \"#{use}\". #{why}"
      end
    end
  rescue ArgumentError
    next # unreadable encoding; not prose
  end
end

if hits.zero?
  puts "Style lint passed (#{files.size} files, #{RULES.size} rule#{RULES.size == 1 ? '' : 's'})."
else
  warn "Style lint failed: #{hits} violation#{hits == 1 ? '' : 's'}."
  exit 1
end
